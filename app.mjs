import { packageFor } from './catalog.mjs';
import { newSession, restoreSession, transition } from './engine.mjs';
import { icon, esc, header } from './ui.mjs';
import { renderReading } from './reading.mjs';
import { renderExam } from './exam.mjs';
import { renderClassroom, renderAuthor } from './classroom.mjs';
import { bindPages, createPageTurns } from './page-turn.mjs';
import { offlineClassroomAudio } from './doubao-offline-audio.mjs';

const app = document.querySelector('#app');
const pageTurns = createPageTurns(app);
const localFile = location.protocol === 'file:';
const staticPreview = document.documentElement.dataset.preview === 'static';
const offline = localFile || staticPreview;
const prefix = 'dadu-reading/v2/';
const day = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Shanghai', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
const memory = new Map();
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const routes = new Set(['home', 'courses', 'watch', 'practice', 'check', 'report', 'class', 'demo', 'author', 'teacher']);
const learningPages = ['home', 'courses', 'watch', 'practice', 'check', 'report', 'class'];
const demoCourse = packageFor(3).courses[0];
let grade = Number(read('grade') ?? legacyRead('grade') ?? 3);
if (!Number.isInteger(grade) || grade < 1 || grade > 6) grade = 3;
let pack;
let course;
let state;
let author;
let route;
let parameter;
let activeVoice;
let activeSpeech;
let live = false;
let storageFailure = false;
let demoState;

function read(key) {
  if (memory.has(key)) return memory.get(key);
  try {
    return JSON.parse(localStorage.getItem(prefix + key) ?? 'null');
  } catch {
    return null;
  }
}
function legacyRead(key) {
  try {
    return JSON.parse(localStorage.getItem('dadu-reading/v1/' + key) ?? 'null');
  } catch {
    return null;
  }
}
function write(key, value) {
  memory.set(key, value);
  try {
    localStorage.setItem(prefix + key, JSON.stringify(value));
  } catch {
    storageFailure = true;
  }
}

function stateKey(item = course) {
  return 'progress/' + pack.id + '/' + item.id;
}
function authorKey() {
  return 'author/' + course.id + '/' + course.lesson.version;
}
function baseState(item) {
  return { version: item.lesson.version, watch: {}, practice: { index: 0, answers: {}, report: null }, classroom: { complete: false } };
}
function migrateLegacy(item) {
  const old = legacyRead('grade-' + grade);
  const next = baseState(item);
  if (old?.lessonId !== item.id) return next;
  const previous = restoreSession(old, item.lesson, day);
  const rawPhase = previous.phase;
  if (rawPhase === 'video' && previous.videoTime === 0) return next;
  const followed = !['video', 'narration'].includes(rawPhase);
  next.watch = {
    tab: rawPhase === 'narration' ? 'follow' : rawPhase === 'replay' ? 'paragraph' : 'video',
    videoTime: previous.videoTime,
    videoDone: rawPhase !== 'video',
    followDone: followed,
    paragraphDone: followed && rawPhase !== 'replay',
    paragraphIndex: previous.nodeIndex,
  };
  next.practice = { index: previous.questionIndex, answers: previous.answers, report: previous.report };
  if (previous.report && ['review', 'topics', 'extension', 'complete'].includes(rawPhase)) {
    next.classroom = {
      reportKey: previous.report.id + ':' + previous.report.submittedAt,
      complete: rawPhase === 'complete',
      phase: rawPhase === 'extension' ? 'topics' : rawPhase,
      reviewIndex: previous.reviewIndex,
      topicIndex: previous.topicIndex,
      review: {},
      topics: {},
    };
  }
  return next;
}
function progressFor(item) {
  const saved = read(stateKey(item));
  return saved?.version === item.lesson.version
    ? { ...baseState(item), ...saved }
    : migrateLegacy(item);
}
function loadCourse(item) {
  course = item;
  state = progressFor(item);
  author = read(authorKey()) ?? {};
}
function loadPack() {
  pack = packageFor(grade);
  const saved = read('course/' + pack.id);
  loadCourse(pack.courses.find((item) => item.id === saved) ?? pack.courses[0]);
}
function save() {
  write(stateKey(), state);
}
function parseRoute() {
  const [name, param] = location.hash.replace(/^#\/?/u, '').split('/');
  return { route: routes.has(name) ? name : name === 'learn' ? 'watch' : 'courses', parameter: param };
}
function go(path) {
  const hash = '#/' + path;
  if (location.hash === hash) render();
  else location.hash = hash;
}
function moduleStatus(item, progress) {
  const { watch, practice, classroom } = progress;
  if (item.route === 'watch') {
    const done = Boolean(watch.videoDone && watch.followDone && watch.paragraphDone);
    const started = Boolean(watch.videoTime || watch.videoDone || watch.followDone || watch.paragraphDone || watch.sentenceIndex);
    return { done, started, label: done ? '已完成' : started ? '学习中' : '待观看', target: 'watch' };
  }
  if (item.route === 'practice') {
    const count = course.lesson.questions.filter((q) => typeof practice.answers?.[q.id] === 'string' && practice.answers[q.id].trim()).length;
    const done = Boolean(practice.report);
    return { done, started: count > 0, label: done ? '已交卷' : count ? '已答 ' + count + '/' + course.lesson.questions.length + ' 题' : '待作答',
      target: done ? 'report' : 'practice' };
  }
  return {
    done: Boolean(classroom.complete), started: Boolean(classroom.reviewIndex || classroom.topicIndex || classroom.phase),
    label: classroom.complete ? '已完成' : !practice.report ? '待交卷' : classroom.phase ? '学习中' : '待学习',
    target: classroom.complete ? 'report' : 'class',
  };
}

function courseBadge(item) {
  const progress = item.id === course.id ? state : progressFor(item);
  const { watch, practice, classroom } = progress;
  if (classroom.complete || (practice.report && item.items.length === 1)) return '<span class="catalog-done" aria-label="已完成">' + icon('check', 18) + '</span>';
  if (watch.videoTime || watch.videoDone || watch.followDone || Object.values(practice.answers ?? {}).some(Boolean)) {
    return '<span class="lesson-badge">学习中</span>';
  }
  return '';
}

function courseList() {
  const lessonIndex = pack.courses.indexOf(course);
  const rows = course.items.map((item) => ({ ...item, ...moduleStatus(item, state) }));
  const active = rows.findLast((item) => !item.done && (item.started || (item.route === 'class' && state.practice.report))) ??
    rows.find((item) => !item.done) ?? rows.at(-1);
  const action = active?.done ? '查看练习报告' : active?.route === 'watch' ? (active.started ? '继续看视频' : '开始看视频') :
    active?.route === 'practice' ? (active.started ? '继续做练习' : '开始应试模拟') : active?.started ? '继续 AI 精讲' : '进入 AI 精讲';
  const sidebar = pack.courses.map((item, index) =>
    '<button type="button" class="lesson-row' + (item.id === course.id ? ' selected' : '') + '" data-course="' + esc(item.id) + '"' +
    (item.id === course.id ? ' aria-current="page"' : '') + '><span class="lesson-number">第 ' + (index + 1) + ' 课</span><strong>' + esc(item.title) +
    '</strong>' + courseBadge(item) + '</button>').join('');
  const controls = '<label class="sr-only" for="package-select">当前课包</label><div class="package-control"><select id="package-select">' +
    Array.from({ length: 6 }, (_, index) => '<option value="' + (index + 1) + '"' + (grade === index + 1 ? ' selected' : '') + '>' + esc(packageFor(index + 1).name) + '</option>').join('') +
    '</select>' + icon('caret', 16) + '</div>';
  app.innerHTML = '<main class="catalog-screen">' + header({ title: '大阅读', back: 'home', middle: controls,
    right: course.items.some((item) => item.route === 'class') ? '<a class="catalog-author" href="#/author">' + icon('pen', 17) + '教研配置</a>' : '' }) +
    '<div class="catalog-body"><section class="catalog-index" aria-label="当前课包的课节"><h2>' + icon('book', 22) + '课程目录</h2>' +
    '<div class="catalog-lessons">' + sidebar + '</div></section><section class="catalog-detail"><div class="catalog-hero"><div><h1>' + esc(course.title) + '</h1>' +
    '<div class="catalog-folio" aria-label="课节翻页"><button type="button" data-lesson-turn="-1" aria-label="上一课"' + (lessonIndex === 0 ? ' disabled' : '') + '>' + icon('back', 17) + '</button>' +
    '<span>第 ' + (lessonIndex + 1) + ' / ' + pack.courses.length + ' 课</span><button type="button" data-lesson-turn="1" aria-label="下一课"' +
    (lessonIndex + 1 >= pack.courses.length ? ' disabled' : '') + '>' + icon('arrow', 17) + '</button></div></div>' +
    (course.image ? '<img src="' + esc(course.image) + '" alt="雨后花园里的纸船">' : '') + '</div>' +
    '<div class="catalog-items" aria-label="本课内容">' + (rows.length
      ? rows.map((item) => '<a class="catalog-item' + (active === item && !item.done ? ' item-current' : '') + '" href="#/' + esc(item.target) + '">' +
        icon(item.icon, 23) + '<strong>' + esc(item.name) + '</strong><span class="catalog-item-status">' + (item.done ? icon('check', 17) : '') + esc(item.label) + '</span>' + icon('chevron', 17) + '</a>').join('')
      : '<p class="empty-note">这节课的内容正在准备。</p>') + '</div>' +
    (active ? '<a class="btn primary catalog-start" href="#/' + esc(active.target) + '">' + action + icon('arrow', 21) + '</a>' : '') +
    '</section></div></main>';
  app.querySelector('#package-select').addEventListener('change', (event) => {
    grade = Number(event.target.value);
    write('grade', grade);
    loadPack();
    render();
    app.querySelector('#package-select')?.focus();
  });
  app.querySelectorAll('[data-course]').forEach((button) => button.addEventListener('click', () => {
    const index = pack.courses.findIndex((item) => item.id === button.dataset.course);
    selectLesson(index, '.lesson-row.selected');
  }));
  app.querySelectorAll('[data-lesson-turn]').forEach((button) => button.addEventListener('click', () => {
    selectLesson(lessonIndex + Number(button.dataset.lessonTurn), `[data-lesson-turn="${button.dataset.lessonTurn}"]:enabled`);
  }));
  bindPages(app.querySelector('.catalog-detail'), {
    previous: lessonIndex > 0 ? () => selectLesson(lessonIndex - 1) : undefined,
    next: lessonIndex + 1 < pack.courses.length ? () => selectLesson(lessonIndex + 1) : undefined,
  });

  function selectLesson(index, focusSelector) {
    const selected = pack.courses[index];
    if (!selected || selected === course) return;
    pageTurns.turnPage(Math.sign(index - lessonIndex), () => {
      write('course/' + pack.id, selected.id);
      loadCourse(selected);
      render();
      if (focusSelector) (app.querySelector(focusSelector) || app.querySelector('.lesson-row.selected'))?.focus({ preventScroll: true });
    });
  }
}

function homePage() {
  const classics = staticPreview
    ? 'https://shiyinxuan020419.github.io/wenyan-ai-recitation-demo/'
    : localFile ? '../AI带背原型-20261124/AI带背-可点击原型.html' : '/classics/';
  app.innerHTML = '<main class="hub-screen">' + header({ title: '小象语文', back: '', right: '<a class="catalog-author" href="#/teacher">' + icon('chart', 20) + '带学进度</a>' }) +
    '<div class="hub-grid"><a href="#/courses" class="hub-entry"><img src="./media/paper-boat.webp" alt="花园里的纸船">' +
    '<span><strong>大阅读</strong><small>进入课程目录</small>' + icon('arrow', 24) + '</span></a>' +
    '<a href="' + esc(classics) + '" class="hub-entry"><img src="./media/classics.webp" alt="小古文故事"><span><strong>小古文</strong><small>进入小古文</small>' + icon('arrow', 24) + '</span></a></div></main>';
}

function instructorPage() {
  const cards = pack.courses.flatMap((item) => {
    const saved = item === course ? state : progressFor(item);
    const { watch, practice, classroom } = saved;
    if (!watch.videoDone && !watch.videoTime && !practice.report && !Object.values(practice.answers ?? {}).some(Boolean)) return [];
    const score = practice.report ? practice.report.score + ' / ' + practice.report.max : '待提交';
    const focus = practice.report?.focus.find((topic) => topic.missingCount > 0)?.title;
    let phase = practice.report ? '已交卷' : watch.paragraphDone ? '已完成阅读' : '学习中';
    if (classroom.complete) phase = '已完成 AI 精讲';
    else if (classroom.phase === 'review') phase = `逐题精讲 · 第 ${classroom.reviewIndex + 1} 题`;
    else if (classroom.phase === 'topics') phase = `考点精讲 · ${item.lesson.topics[classroom.topicIndex]?.title || ''}`;
    else if (classroom.phase === 'culture') phase = '正在学习文化常识';
    return ['<article class="progress-card"><h2>' + esc(item.title) + '</h2><p>' + phase + ' · 练习 ' + esc(score) + '</p>' +
      (focus ? '<p>可继续巩固：' + esc(focus) + '</p>' : '') + '</article>'];
  });
  app.innerHTML = '<main class="catalog-screen">' + header({ title: '带学进度', back: 'home', middle: esc(pack.name) }) +
    '<div class="progress-list">' + (cards.join('') || '<p class="empty-note">孩子开始后，这里会显示本机学习进度。</p>') + '</div></main>';
}

function lockedClass() {
  app.innerHTML = '<main class="catalog-screen">' + header({ title: 'AI 精讲', back: 'courses', middle: esc(course.title) }) +
    '<div class="locked-scene"><span>' + icon('spark', 35) + '</span><h1>先完成应试模拟</h1>' +
    '<p>交卷后，老师会根据你这次的作答逐题讲解。也可以先用示例作答体验课堂。</p>' +
    '<div class="locked-actions"><a class="btn primary" href="#/practice">去做练习' + icon('arrow', 20) + '</a>' +
    '<a class="btn secondary" href="#/demo">先体验 AI 精讲</a></div></div></main>';
}

function newDemo(chapter) {
  const lesson = demoCourse.lesson;
  const answers = Object.fromEntries(lesson.questions.map((question) => {
    if (question.id === 'q2') return [question.id, question.options.find(({ id }) => id !== question.correctOption).id];
    if (question.id === 'q5') return [question.id, '落叶前的水越积越高。'];
    return [question.id, question.correctOption || question.model];
  }));
  const sample = { ...newSession(lesson, day), phase: 'practice', answers };
  const report = transition(sample, lesson, { type: 'SUBMIT' }).report;
  return {
    practice: { report },
    classroom: {
      reportKey: `${report.id}:${report.submittedAt}`,
      phase: ['topics', 'culture'].includes(chapter) ? chapter : 'review',
      reviewIndex: 0, topicIndex: 0, review: {}, topics: {}, complete: false,
    },
  };
}

function openDemoChapter(chapter) {
  if (parameter === chapter) {
    stopSpeech();
    stopVoice();
    demoState = undefined;
  }
  go(`demo/${chapter}`);
}

function stopSpeech() {
  activeSpeech?.finish(false);
  const synth = window.speechSynthesis;
  synth?.cancel();
  if (synth?.paused) synth.resume();
}
function browserSpeech(turn, text) {
  if (activeSpeech !== turn) return;
  if (turn.paused) {
    turn.pendingBrowser = () => browserSpeech(turn, text);
    return;
  }
  const synth = window.speechSynthesis;
  if (!synth || typeof SpeechSynthesisUtterance !== 'function') {
    turn.finish(false);
    return;
  }
  const utterance = new SpeechSynthesisUtterance(text);
  const localChinese = synth.getVoices().find((voice) => voice.localService && /^zh[-_]CN$/iu.test(voice.lang)) ??
    synth.getVoices().find((voice) => voice.localService && /^zh/iu.test(voice.lang));
  if (localChinese) utterance.voice = localChinese;
  utterance.lang = 'zh-CN';
  utterance.rate = 0.87;
  utterance.onstart = turn.started;
  utterance.onend = () => turn.finish(true);
  utterance.onerror = () => turn.finish(false);
  turn.browser = true;
  synth.speak(utterance);
}

async function playTts(turn, text) {
  const packagedClip = offline ? offlineClassroomAudio.get(text) : undefined;
  if ((offline && !packagedClip) || text.length > 500) return browserSpeech(turn, text);
  try {
    if (!packagedClip) {
      const response = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }),
        signal: turn.controller.signal,
      });
      if (!response.ok) throw new Error('TTS unavailable');
      const audioBlob = await response.blob();
      if (activeSpeech !== turn) return;
      turn.url = URL.createObjectURL(audioBlob);
    }
    const audio = new Audio(packagedClip || turn.url);
    turn.audio = audio;
    audio.addEventListener('playing', turn.started);
    audio.addEventListener('ended', () => turn.finish(true), { once: true });
    audio.addEventListener('error', () => turn.fallback(), { once: true });
    if (!turn.paused) await audio.play();
  } catch {
    turn.fallback();
  }
}

function pauseSpeech() {
  const turn = activeSpeech;
  if (!turn) return false;
  turn.paused = true;
  turn.audio?.pause();
  if (turn.browser) window.speechSynthesis?.pause();
  return true;
}

function resumeSpeech() {
  const turn = activeSpeech;
  if (!turn?.paused) return false;
  turn.paused = false;
  if (turn.audio) void turn.audio.play().catch(turn.fallback);
  else if (turn.browser) {
    window.speechSynthesis?.resume();
    turn.started();
  } else if (turn.pendingBrowser) {
    const start = turn.pendingBrowser;
    turn.pendingBrowser = undefined;
    start();
  }
  return true;
}

function say(value, { onStart } = {}) {
  const text = String(value ?? '').trim();
  if (!text) return Promise.resolve(false);
  stopSpeech();
  return new Promise((resolve) => {
    const turn = {
      controller: new AbortController(),
      started() {
        if (activeSpeech === turn && !turn.paused) onStart?.();
      },
      releaseAudio() {
        turn.audio?.pause();
        if (turn.url) URL.revokeObjectURL(turn.url);
        turn.audio = undefined;
        turn.url = undefined;
      },
      finish(spoken) {
        if (activeSpeech !== turn) return;
        activeSpeech = undefined;
        turn.controller.abort();
        turn.releaseAudio();
        resolve(spoken);
      },
      fallback() {
        if (activeSpeech !== turn || turn.fallingBack) return;
        turn.fallingBack = true;
        turn.releaseAudio();
        browserSpeech(turn, text);
      },
    };
    activeSpeech = turn;
    void playTts(turn, text);
  });
}
function stopVoice() {
  const recognizer = activeVoice;
  activeVoice = undefined;
  if (recognizer) recognizer.abort();
}
function listen({ onResult, onError, onEnd } = {}) {
  if (!SpeechRecognition) return null;
  stopSpeech();
  stopVoice();
  const recognizer = new SpeechRecognition();
  recognizer.lang = 'zh-CN';
  recognizer.interimResults = false;
  recognizer.maxAlternatives = 1;
  activeVoice = recognizer;
  recognizer.onresult = (event) => {
    if (activeVoice !== recognizer) return;
    const transcript = Array.from(event.results).map((result) => result[0].transcript).join('');
    if (transcript) onResult?.(transcript);
  };
  recognizer.onerror = (event) => { if (activeVoice === recognizer) onError?.(event.error); };
  recognizer.onend = () => {
    if (activeVoice !== recognizer) return;
    activeVoice = undefined;
    onEnd?.();
  };
  try {
    recognizer.start();
    return recognizer;
  } catch {
    activeVoice = undefined;
    return null;
  }
}
async function coach(payload) {
  if (!live) return null;
  try {
    const response = await fetch('/api/coach', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
    return response.ok ? (await response.json()).text ?? null : null;
  } catch {
    return null;
  }
}

function render() {
  const linkedCourse = course;
  const linkedState = state;
  const linkedAuthor = author;
  const key = stateKey(linkedCourse);
  const settingsKey = authorKey();
  const ctx = {
    root: app, lesson: linkedCourse.lesson, course: linkedCourse, state: linkedState, author: linkedAuthor, route, parameter, localFile,
    save: () => write(key, linkedState), saveAuthor: () => write(settingsKey, linkedAuthor), render, go, say, stopSpeech, pauseSpeech, resumeSpeech, listen,
    bindPages, turnPage: pageTurns.turnPage,
    get live() { return live; },
    coach,
  };
  app.dataset.route = route;
  app.classList.toggle('author-viewport', route === 'author');
  if (route === 'courses') courseList();
  else if (route === 'home') homePage();
  else if (route === 'teacher') instructorPage();
  else if (route === 'watch' && course.items.some((item) => item.route === 'watch')) renderReading(ctx);
  else if (route === 'author' && course.items.some((item) => item.route === 'class')) renderAuthor(ctx);
  else if (route === 'demo') {
    demoState ||= newDemo(parameter);
    renderClassroom({ ...ctx, demo: true, parameter: undefined, state: demoState, lesson: demoCourse.lesson,
      course: demoCourse, author: {}, live: false, openDemoChapter, save() {} });
  }
  else if (route === 'class' && course.items.some((item) => item.route === 'class')) {
    if (state.practice.report) renderClassroom(ctx);
    else lockedClass();
  } else if (['practice', 'check', 'report'].includes(route)) renderExam(ctx);
  else go('courses');

  if (storageFailure) app.insertAdjacentHTML('beforeend', '<p class="storage-alert" role="status">浏览器暂时无法保存进度。</p>');
}

function updateRoute() {
  const parsed = parseRoute();
  const from = learningPages.indexOf(route);
  const to = learningPages.indexOf(parsed.route);
  const direction = from >= 0 && to >= 0 ? Math.sign(to - from) : 0;
  pageTurns.updateAfterHash(direction, () => {
    if (parsed.route !== route || parsed.parameter !== parameter) {
      stopSpeech();
      stopVoice();
      app.querySelectorAll('video, audio').forEach((media) => media.pause());
      demoState = undefined;
    }
    route = parsed.route;
    parameter = parsed.parameter;
    render();
  });
}
window.addEventListener('hashchange', updateRoute);
window.addEventListener('pagehide', () => {
  if (route && !['courses', 'home', 'author', 'teacher', 'demo'].includes(route)) save();
  stopSpeech();
  stopVoice();
});

loadPack();
updateRoute();
if (!offline) {
  fetch('/api/coach').then((res) => res.ok ? res.json() : null).then((data) => {
    live = data?.available === true;
  }).catch(() => {});
}
