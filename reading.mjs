import { gradeAnswer } from './engine.mjs';
import { esc, header, icon, teacherArt } from './ui.mjs';

const stages = [
  ['video', '看视频'],
  ['follow', '跟读'],
  ['paragraph', '逐段精讲'],
];
const segmenter = new Intl.Segmenter('zh-Hans', { granularity: 'sentence' });
const speedOptions = [0.75, 1, 1.25, 1.5, 2];
const poster = 'media/paper-boat.webp';
const clamp = (value, lo, hi) => Math.max(lo, Math.min(hi, value));
const pad = (value) => String(value).padStart(2, '0');
const stagePosition = (tab) => stages.findIndex(([id]) => id === tab);

function timestamp(time) {
  const seconds = Math.max(0, Math.floor(time || 0));
  return pad(Math.floor(seconds / 60)) + ':' + pad(seconds % 60);
}

function collectSentences(lesson) {
  return lesson.paragraphs.flatMap(({ text }) =>
    Array.from(segmenter.segment(text), ({ segment }) => segment.trim()).filter(Boolean));
}

function stateOf(ctx) {
  const state = ctx.state.watch ??= {};
  const defaults = {
    tab: 'video', videoTime: 0, videoDone: false,
    speed: 1, brightness: 0.75, volume: 0.85,
    sentenceIndex: 0, followStep: 'lead', followText: '', followDone: false,
    paragraphIndex: 0, paragraphDone: false, explanations: {},
  };
  for (const [key, value] of Object.entries(defaults)) state[key] ??= value;
  state.followed ??= state.followDone ? collectSentences(ctx.lesson).map((_, index) => index) : [];
  state.paragraphsDone ??= state.paragraphDone ? paragraphNodes(ctx.lesson).map(({ id }) => id) : [];
  return state;
}

function button(label, action, type = '', symbol = '') {
  return '<button type="button" class="btn rd-btn ' + type + '" data-rd="' + action + '">' +
    (symbol ? icon(symbol, 19) : '') + '<span>' + label + '</span></button>';
}

function tabMenu(state) {
  const position = stagePosition(state.tab);
  const arrow = (step) => {
    const [id, title] = stages[position + step] ?? [];
    const label = (step < 0 ? '上一页' : '下一页') + (title ? '，' + title : '');
    return '<button class="rd-page-arrow" type="button" data-rd="stage-page" data-tab="' + (id ?? state.tab) +
      '" aria-label="' + label + '" title="' + label + '"' + (id ? '' : ' disabled') + '>' +
      icon(step < 0 ? 'back' : 'arrow', 17) + '</button>';
  };
  return '<nav class="rd-tabs" aria-label="阅读环节">' + arrow(-1) + stages.map(([id, title]) =>
    '<button type="button" data-rd="tab" data-tab="' + id + '" aria-current="' +
    (state.tab === id ? 'step' : 'false') + '">' + title + '</button>').join('') + arrow(1) + '</nav>';
}

function topBar(ctx, state, theme = 'light') {
  return header({
    title: '课程目录', back: 'courses', middle: esc(ctx.lesson.title), right: tabMenu(state), theme: theme || 'light',
  });
}

function saveRender(ctx) {
  ctx.save();
  ctx.render();
}

function turnToStage(ctx, state, tab, { lead = false, focus = false } = {}) {
  const target = stagePosition(tab);
  const current = stagePosition(state.tab);
  if (target < 0 || target === current) return;
  ctx.turnPage(target > current ? 1 : -1, () => {
    ctx.stopSpeech();
    const movie = ctx.root.querySelector('.rd-movie');
    if (movie?.readyState) state.videoTime = movie.currentTime;
    const clip = ctx.root.querySelector('.rd-clip');
    if (clip?.readyState && !clip.paused) state.clipTime = clip.currentTime;
    state.tab = tab;
    saveRender(ctx);
    if (focus) ctx.root.querySelector('.rd-tabs [aria-current="step"]')?.focus({ preventScroll: true });
    if (lead) ctx.root.querySelector('[data-rd="lead-sentence"]')?.click();
  });
}

function movieMarkup(ctx, state) {
  const movieSource = ctx.lesson.video;
  if (!movieSource) {
    return '<section class="rd-page rd-empty">' + topBar(ctx, state, '') +
      '<div class="rd-empty-body"><h2>本课原文</h2>' +
      ctx.lesson.paragraphs.map(({ text }) => '<p>' + esc(text) + '</p>').join('') +
      button('开始跟读', 'follow-open', 'primary', 'arrow') + '</div></section>';
  }
  const speed = state.speed || 1;
  const currentTime = state.videoTime || 0;
  const completed = state.videoDone && currentTime >= (state.videoDuration || 21) - 0.15;
  const captions = ctx.localFile && typeof __DADU_LOCAL_CAPTIONS__ === 'string'
    ? __DADU_LOCAL_CAPTIONS__ : 'media/paper-boat.vtt';
  return '<section class="rd-page rd-player">' + topBar(ctx, state, 'dark') +
    '<div class="rd-gesture" tabindex="0" aria-label="情景引入。左右滑动翻页，上下滑动左半屏调整亮度，右半屏调整音量">' +
    '<video class="rd-movie" src="' + esc(movieSource) + '" poster="' + poster + '" preload="metadata" playsinline>' +
    '<track kind="captions" src="' + esc(captions) + '" srclang="zh-Hans" label="中文字幕"></video></div>' +
    '<div class="rd-movie-center"' + (completed ? ' hidden' : '') + '>' +
      (currentTime > 0.3 ? '<p>上次看到 ' + timestamp(currentTime) + '</p>' : '') +
      button(currentTime > 0.3 ? '继续播放' : '播放视频', 'video-toggle', 'primary', 'play') + '</div>' +
    '<div class="rd-gesture-meter" hidden><span class="rd-meter-icon"></span><span class="rd-meter-track"><i></i></span><b></b></div>' +
    '<div class="rd-movie-error" role="status" hidden></div>' +
    '<div class="rd-video-controls"><button class="rd-control rd-play-toggle" type="button" data-rd="video-toggle" aria-label="播放">' + icon('play', 22) + '</button>' +
    '<output class="rd-video-time">' + timestamp(currentTime) + ' / ' + timestamp(state.videoDuration || 21) + '</output>' +
    '<input class="rd-scrub" type="range" min="0" max="' + (state.videoDuration || 21) + '" step=".1" value="' + currentTime + '" aria-label="播放进度">' +
    '<div class="rd-speed-device"><select class="rd-speed" aria-label="播放倍速">' +
    speedOptions.map((value) => '<option value="' + value + '"' + (value === speed ? ' selected' : '') + '>' + (value === 1 ? '1.0' : value) + '×</option>').join('') +
    '</select></div><div class="rd-video-end"' + (completed ? '' : ' hidden') + '>' +
    '<span class="rd-video-watched">' + icon('check', 18) + '已看完</span>' +
    button('重播', 'video-replay', 'rd-outline-dark', 'replay') + '</div>' +
    button('开始跟读', 'follow-open', 'primary rd-follow-next') + '</div></section>';
}

function mountMovie(page, ctx, state, bind, cleanup) {
  const media = page.querySelector('.rd-movie');
  if (!media) return;
  const surface = page.querySelector('.rd-gesture');
  const center = page.querySelector('.rd-movie-center');
  const range = page.querySelector('.rd-scrub');
  const display = page.querySelector('.rd-video-time');
  const playBtn = page.querySelector('.rd-play-toggle');
  const end = page.querySelector('.rd-video-end');
  const speed = page.querySelector('.rd-speed');
  const error = page.querySelector('.rd-movie-error');
  const meter = page.querySelector('.rd-gesture-meter');
  let hideMeter;
  let gesture;
  let lastSaved = 0;
  let ignoreClick = 0;
  let loaded = media.readyState > 0;

  function notify(message) {
    error.textContent = message;
    error.hidden = !message;
  }

  const limit = () => Number.isFinite(media.duration) && media.duration > 0 ? media.duration : (state.videoDuration || 21);
  function sync() {
    const time = loaded ? media.currentTime : state.videoTime;
    const duration = limit();
    const reachesEnd = state.videoDone && duration - time <= 0.14;
    center.hidden = !media.paused || reachesEnd;
    if (!center.hidden && time > 0.3) {
      const status = center.querySelector('p') ?? center.insertBefore(document.createElement('p'), center.firstChild);
      status.textContent = '上次看到 ' + timestamp(time);
      center.querySelector('button span').textContent = '继续播放';
    }
    if (!center.hidden && time <= 0.3) {
      center.querySelector('p')?.remove();
      center.querySelector('button span').textContent = '播放视频';
    }
    end.hidden = !reachesEnd;
    speed.parentElement.hidden = reachesEnd;
    range.max = String(duration);
    range.value = String(time);
    range.style.setProperty('--rd-progress', 100 * time / duration + '%');
    range.setAttribute('aria-valuetext', timestamp(time) + '，总长 ' + timestamp(duration));
    display.value = timestamp(time) + ' / ' + timestamp(duration);
    playBtn.setAttribute('aria-label', media.paused ? '播放' : '暂停');
    playBtn.innerHTML = icon(media.paused ? 'play' : 'pause', 22);
    page.classList.toggle('rd-is-playing', !media.paused);
    page.classList.toggle('rd-ended', reachesEnd);
  }

  function remember(force = false) {
    if (!loaded) return;
    state.videoTime = media.currentTime;
    state.videoDuration = limit();
    if (force || performance.now() - lastSaved >= 850) {
      ctx.save();
      lastSaved = performance.now();
    }
  }

  function applyBrightness() {
    media.style.filter = 'brightness(' + (0.4 + 0.8 * state.brightness) + ')';
  }

  function load() {
    loaded = true;
    media.currentTime = clamp(state.videoTime || 0, 0, limit());
    media.volume = clamp(state.volume ?? 0.85, 0, 1);
    media.playbackRate = speedOptions.includes(state.speed) ? state.speed : 1;
    sync();
  }

  function toggle(restart = false) {
    if (!media.paused && !restart) {
      media.pause();
      return;
    }
    if (restart || media.ended || media.currentTime >= limit() - 0.14) media.currentTime = 0;
    notify('');
    media.play().catch(() => notify('请点击播放，或稍后再试。'));
  }

  function showLevel(kind, level) {
    clearTimeout(hideMeter);
    meter.dataset.side = kind === 'brightness' ? 'left' : 'right';
    meter.querySelector('b').textContent = kind === 'brightness' ? '亮度' : '音量';
    meter.querySelector('i').style.height = Math.round(level * 100) + '%';
    meter.querySelector('.rd-meter-icon').innerHTML = icon(kind === 'brightness' ? 'sun' : 'sound', 24);
    meter.hidden = false;
    hideMeter = setTimeout(() => { meter.hidden = true; }, 850);
  }

  function setLevel(kind, value) {
    const next = clamp(value, 0, 1);
    if (kind === 'brightness') {
      state.brightness = next;
      applyBrightness();
    } else {
      media.volume = next;
      state.volume = media.volume;
      if (Math.abs(media.volume - next) > 0.05) notify('此浏览器请使用设备音量键。');
    }
    showLevel(kind, state[kind]);
  }

  applyBrightness();
  page.querySelectorAll('[data-rd="video-toggle"]').forEach((control) =>
    control.addEventListener('click', () => toggle()));
  page.querySelector('[data-rd="video-replay"]').addEventListener('click', () => toggle(true));
  bind(media, 'loadedmetadata', load);
  if (loaded) load();
  for (const event of ['play', 'pause', 'seeked', 'timeupdate']) {
    bind(media, event, () => {
      remember(event !== 'timeupdate');
      sync();
    });
  }
  bind(media, 'ended', () => {
    state.videoDone = true;
    remember(true);
    sync();
  });
  bind(media, 'error', () => notify('视频暂时无法播放，可以先跟读。'));
  bind(range, 'input', () => {
    if (loaded) media.currentTime = Math.min(Number(range.value), limit() - (state.videoDone ? 0 : 0.01));
    sync();
  });
  bind(range, 'change', () => remember(true));
  bind(speed, 'change', () => {
    media.playbackRate = state.speed = Number(speed.value);
    ctx.save();
  });
  bind(surface, 'pointerdown', (event) => {
    if (event.button !== 0 || !event.isPrimary) return;
    const rect = surface.getBoundingClientRect();
    const kind = event.clientX - rect.x < rect.width / 2 ? 'brightness' : 'volume';
    gesture = { pointer: event.pointerId, kind, y: event.clientY, x: event.clientX, initial: state[kind] };
  });
  bind(surface, 'pointermove', (event) => {
    if (event.pointerId !== gesture?.pointer) return;
    const dy = gesture.y - event.clientY;
    const dx = Math.abs(gesture.x - event.clientX);
    if (!gesture.axis && Math.max(Math.abs(dy), dx) >= 10) {
      if (Math.abs(dy) > dx * 1.25) gesture.axis = 'vertical';
      else if (dx > Math.abs(dy) * 1.25) gesture.axis = 'horizontal';
    }
    if (gesture.axis === 'vertical') {
      setLevel(gesture.kind, gesture.initial + dy / Math.max(90, surface.clientHeight * 0.8));
    }
  });
  function release(event) {
    if (event.pointerId !== gesture?.pointer) return;
    if (gesture.axis) ignoreClick = performance.now() + 300;
    if (gesture.axis === 'vertical') ctx.save();
    gesture = null;
  }
  bind(window, 'pointerup', release);
  bind(window, 'pointercancel', release);
  bind(surface, 'click', () => { if (performance.now() > ignoreClick) toggle(); });
  bind(surface, 'keydown', (event) => {
    if (event.key === ' ') {
      event.preventDefault();
      toggle();
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
      event.preventDefault();
      const kind = event.shiftKey ? 'brightness' : 'volume';
      setLevel(kind, state[kind] + (event.key === 'ArrowUp' ? 0.08 : -0.08));
      ctx.save();
    }
  });
  cleanup.push(() => { clearTimeout(hideMeter); media.pause(); });
}

function normalizeSpeech(text) {
  return Array.from(text.normalize('NFKC').trim()).filter((char) => /[\p{L}\p{N}]/u.test(char));
}

function compareRead(expected, answer) {
  const target = normalizeSpeech(expected);
  const actual = normalizeSpeech(answer);
  if (!actual.length) return '这句跟读完成了。想再听一遍，可以点重读这句。';
  const grid = Array.from({ length: target.length + 1 }, () => new Uint16Array(actual.length + 1));
  for (let i = target.length - 1; i >= 0; i--) {
    for (let j = actual.length - 1; j >= 0; j--) {
      grid[i][j] = target[i] === actual[j] ? grid[i + 1][j + 1] + 1 :
        Math.max(grid[i + 1][j], grid[i][j + 1]);
    }
  }
  const length = grid[0][0];
  if (length === target.length) return '这句话已经读完整了。读到标点时，可以稍停一下。';
  if (length < target.length * 0.55) return '这一句还没有听完整。可以先再听一遍，跟着慢慢读。';
  let i = 0;
  let j = 0;
  let missed = '';
  let longest = '';
  while (i < target.length) {
    if (target[i] === actual[j]) {
      if (missed.length > longest.length) longest = missed;
      missed = '';
      i++;
      j++;
    } else if (j < actual.length && grid[i][j + 1] > grid[i + 1][j]) {
      j++;
    } else {
      missed += target[i++];
    }
  }
  if (missed.length > longest.length) longest = missed;
  return '这一句跟得不错。再把「' + longest.slice(0, 8) + '」也读出来。';
}

function wave() {
  return '<span class="rd-wave" aria-hidden="true">' + Array.from({ length: 21 }, (_, index) => {
    const height = [4, 7, 11, 16, 13, 8, 13, 19, 27, 18, 33, 21, 26, 12, 17, 21, 9, 14, 6, 10, 5][index];
    return '<i style="--wave:' + height + 'px;--delay:' + (index * 48) + 'ms"></i>';
  }).join('') + '</span>';
}

function followMarkup(ctx, state, sentences) {
  if (!sentences.length) {
    return '<section class="rd-page rd-empty">' + topBar(ctx, state, '') +
      '<div class="rd-empty-body"><h2>本课没有配置跟读正文</h2>' +
      button('返回课程', 'return-course', 'primary') + '</div></section>';
  }
  const index = clamp(state.sentenceIndex || 0, 0, sentences.length - 1);
  const step = state.followStep || 'lead';
  const status = ['听一句', '跟一句', '一句反馈'].map((title, i) =>
    '<span' + (['lead', 'repeat', 'feedback'][i] === step ? ' class="rd-step-active"' : '') + '>' + title + '</span>').join('');
  const list = '<ol class="rd-sentences">' + sentences.map((text, i) =>
    '<li><button type="button" data-rd="sentence" data-index="' + i + '"' +
    (i === index ? ' aria-current="true"' : '') + '><span class="rd-read-check">' +
    (state.followed.includes(i) ? icon('check', 15) : '') + '</span>' +
    '<span>' + esc(text) + '</span></button></li>').join('') + '</ol>';
  let interaction;
  if (step === 'repeat') {
    interaction = '<h2>轮到你跟读</h2><div class="rd-voice-status" role="status">' +
      '<span class="rd-speaker">' + icon('mic', 24) + '</span>' + wave() + '<span data-rd-voice-label>试着把这一句完整读出来</span></div>' +
      '<div class="rd-follow-input" hidden><label for="rd-follow-typed">跟读文字</label><textarea id="rd-follow-typed" maxlength="180" rows="2" placeholder="写下你读出的这一句">' +
      esc(state.followText) + '</textarea></div>' +
      '<div class="rd-follow-actions">' + button('再听一遍', 'read-again', '', 'replay') +
      button('开始跟读', 'record-follow', 'primary', 'mic') + button('读完了', 'finish-follow', 'primary') +
      '<button type="button" class="rd-text-link" data-rd="type-follow">用文字输入</button></div>';
  } else if (step === 'feedback') {
    interaction = '<h2>这一句读得怎么样</h2><div class="rd-feedback" role="status">' +
      esc(state.followFeedback) + '</div><div class="rd-follow-actions">' +
      button('重读这句', 'read-again') +
      button(index === sentences.length - 1 ? (state.followDone ? '进入逐段精讲' : '继续未读句子') : '下一句', 'next-sentence', 'primary', 'arrow') +
      '</div>';
  } else {
    interaction = '<h2>AI 领读</h2><div class="rd-lead-voice"><span class="rd-speaker">' + icon('sound', 24) + '</span>' + wave() + '</div>' +
      '<div class="rd-follow-actions rd-lead-actions">' + button('听这一句', 'lead-sentence', 'primary', 'sound') + '</div>';
  }
  return '<section class="rd-page rd-paper">' + topBar(ctx, state, '') +
    '<div class="rd-follow-layout"><section class="rd-reading-article" aria-label="课文原文">' + list + '</section>' +
    '<section class="rd-follow-panel" aria-label="逐句跟读练习"><header class="rd-follow-head">' +
    '<p>第 ' + (index + 1) + ' 句 / 共 ' + sentences.length + ' 句</p><div class="rd-steps">' + status + '</div></header>' +
    '<div class="rd-follow-stage">' + interaction + '</div></section></div></section>';
}

function mountFollow(page, ctx, state, sentences, bind, cleanup) {
  if (!sentences.length) return;
  const index = clamp(state.sentenceIndex || 0, 0, sentences.length - 1);
  const text = sentences[index];
  let handoffTimer;
  const voice = page.querySelector('[data-rd-voice-label]');
  const field = page.querySelector('.rd-follow-input');
  const input = page.querySelector('#rd-follow-typed');
  const voiceButton = page.querySelector('[data-rd="record-follow"]');
  let recognizer;
  let awaitingSpeech = false;
  const storage = (value) => { state.followText = value; ctx.save(); };

  function finish() {
    if (!page.isConnected) return;
    cleanupVoice();
    state.followFeedback = compareRead(text, state.followText || '');
    state.followStep = 'feedback';
    if (!state.followed.includes(index)) state.followed.push(index);
    state.followDone = state.followed.length === sentences.length;
    saveRender(ctx);
    void ctx.say(state.followFeedback);
  }
  function cleanupVoice() {
    clearTimeout(handoffTimer);
    const handle = recognizer;
    recognizer = null;
    handle?.abort();
  }
  function record() {
    if (recognizer) {
      awaitingSpeech = true;
      recognizer.stop();
      handoffTimer = setTimeout(finish, 850);
      return;
    }
    const detected = ctx.listen({
      onResult(value) {
        if (page.isConnected && typeof value === 'string') {
          storage(value);
          if (input) input.value = value;
        }
      },
      onError() {
        if (!page.isConnected) return;
        page.classList.remove('rd-is-recording');
        voice.textContent = '麦克风暂时不可用，可以继续跟读或用文字输入。';
        voiceButton.hidden = false;
        recognizer = null;
      },
      onEnd() {
        if (!page.isConnected) return;
        page.classList.remove('rd-is-recording');
        recognizer = null;
        if (awaitingSpeech) finish();
        else {
          voice.textContent = state.followText ? '听到了。读完可以查看反馈。' : '准备好可以继续跟读';
          voiceButton.hidden = false;
        }
      },
    });
    recognizer = detected || null;
    voice.textContent = detected ? '正在听…' : '可以直接跟读，或用文字输入。';
    if (detected) {
      voiceButton.hidden = true;
      page.classList.add('rd-is-recording');
    }
  }

  cleanup.push(cleanupVoice);
  const lead = page.querySelector('[data-rd="lead-sentence"]');
  if (lead) {
    const source = 'media/follow-' + ctx.lesson.id + '-' + (index + 1) + '.mp3';
    const audio = new Audio(source);
    let talking = false;
    let speechRequest = 0;
    function leadDone() {
      if (!page.isConnected) return;
      talking = false;
      state.followStep = 'repeat';
      saveRender(ctx);
    }
    async function playLead() {
      if (talking) {
        audio.pause();
        ctx.stopSpeech();
        speechRequest++;
        talking = false;
        lead.innerHTML = icon('sound', 19) + '<span>继续领读</span>';
        page.classList.remove('rd-is-leading');
        return;
      }
      talking = true;
      lead.innerHTML = icon('pause', 19) + '<span>暂停领读</span>';
      page.classList.add('rd-is-leading');
      const request = ++speechRequest;
      try {
        await audio.play();
      } catch {
        if (!page.isConnected || request !== speechRequest) return;
        const couldRead = await ctx.say(text);
        if (!page.isConnected || request !== speechRequest) return;
        if (couldRead) leadDone();
        else {
          talking = false;
          page.classList.remove('rd-is-leading');
          lead.innerHTML = '<span>跟读这一句</span>' + icon('arrow', 19);
          lead.removeEventListener('click', playLead);
          lead.addEventListener('click', leadDone, { once: true });
        }
      }
    }
    bind(lead, 'click', playLead);
    bind(audio, 'ended', leadDone);
    cleanup.push(() => { speechRequest++; audio.pause(); });
  }

  page.querySelector('[data-rd="read-again"]')?.addEventListener('click', () => {
    ctx.stopSpeech();
    state.followStep = 'lead';
    state.followText = '';
    saveRender(ctx);
    ctx.root.querySelector('[data-rd="lead-sentence"]')?.click();
  });
  voiceButton?.addEventListener('click', record);
  page.querySelector('[data-rd="type-follow"]')?.addEventListener('click', () => {
    field.hidden = false;
    input.focus();
  });
  input?.addEventListener('input', () => storage(input.value));
  page.querySelector('[data-rd="finish-follow"]')?.addEventListener('click', () => {
    if (recognizer) record();
    else finish();
  });
  page.querySelector('[data-rd="next-sentence"]')?.addEventListener('click', () => {
    if (index === sentences.length - 1 && state.followDone) {
      state.followStep = 'lead';
      state.followText = '';
      turnToStage(ctx, state, 'paragraph');
      return;
    }
    const next = index === sentences.length - 1 ? sentences.findIndex((_, i) => !state.followed.includes(i)) : index + 1;
    ctx.turnPage(Math.sign(next - index), () => {
      ctx.stopSpeech();
      state.sentenceIndex = next;
      state.followStep = 'lead';
      state.followText = '';
      saveRender(ctx);
      ctx.root.querySelector('[data-rd="lead-sentence"]')?.click();
    });
  });
  for (const item of page.querySelectorAll('[data-rd="sentence"]')) {
    item.addEventListener('click', () => {
      const next = Number(item.dataset.index);
      if (next === index) return;
      ctx.turnPage(Math.sign(next - index), () => {
        ctx.stopSpeech();
        state.sentenceIndex = next;
        state.followStep = 'lead';
        state.followText = '';
        saveRender(ctx);
      });
    });
  }
  const current = page.querySelector('.rd-sentences [aria-current]');
  const article = page.querySelector('.rd-reading-article');
  if (current && article) {
    article.scrollTop = Math.max(0, current.offsetTop - article.offsetTop - article.clientHeight * 0.35);
  }
}

function paragraphNodes(lesson) {
  return lesson.nodes?.length ? lesson.nodes : lesson.paragraphs.map((paragraph, index) => ({
    id: paragraph.id, label: '第 ' + (index + 1) + ' 段',
    evidence: [paragraph.id], question: '这一段讲了什么？',
    hint: '看看这一段先说了谁、又发生了什么。', model: paragraph.text, points: [],
  }));
}

function paragraphMarkup(ctx, state, nodes) {
  if (!nodes.length) {
    return '<section class="rd-page rd-empty">' + topBar(ctx, state, '') +
      '<div class="rd-empty-body"><h2>本课没有配置逐段精讲</h2>' +
      button('返回课程', 'return-course', 'primary') + '</div></section>';
  }
  const index = clamp(state.paragraphIndex || 0, 0, nodes.length - 1);
  const node = nodes[index];
  const item = state.explanations[node.id] ?? {};
  const hasClip = Boolean(ctx.lesson.video && Number.isFinite(node.start) && Number.isFinite(node.end));
  const previouslyCompleted = state.paragraphsDone.includes(node.id) && !state.explanations[node.id];
  const ready = Boolean(item.ready) || previouslyCompleted || !hasClip;
  const picture = hasClip
    ? '<video class="rd-clip" src="' + esc(ctx.lesson.video) + '" poster="media/paper-boat-' + (index + 1) + '.webp" preload="metadata" playsinline></video>'
    : '<article class="rd-paragraph-text">' + ctx.lesson.paragraphs.filter((entry) => node.evidence.includes(entry.id)).map((entry) => '<p>' + esc(entry.text) + '</p>').join('') + '</article>';
  const finished = Boolean(item.accepted) || previouslyCompleted;
  const completed = state.paragraphDone;
  const isLast = index === nodes.length - 1;
  const nextLabel = isLast ? (completed ? '返回课程' : '继续未读段落') : '下一段';
  const coach = item.feedback || (previouslyCompleted ? node.model : (node.readingCue ?? '') + node.question);
  return '<section class="rd-page rd-player rd-paragraph' + (ready ? ' rd-has-coach' : '') + (hasClip ? '' : ' rd-text-stage') + '">' +
    topBar(ctx, state, hasClip ? 'dark' : '') + '<div class="rd-segment-art">' + picture + '</div>' +
    '<div class="rd-paragraph-count">第 ' + (index + 1) + ' 段 / 共 ' + nodes.length + ' 段</div>' +
    '<div class="rd-clip-center"' + (ready ? ' hidden' : '') + '>' + button('播放片段', 'clip-play', 'primary', 'play') + '</div>' +
    '<div class="rd-paragraph-mark"' + (ready && node.id === 'stuck' ? '' : ' hidden') + '><span>落叶前</span><i></i></div>' +
    '<div class="rd-corner-teacher"' + (ready ? '' : ' hidden') + '>' + teacherArt() + '</div>' +
    '<div class="rd-answer-dock" hidden><form class="rd-answer-form"><label for="rd-paragraph-answer">说说你的发现</label>' +
      '<textarea rows="2" id="rd-paragraph-answer" maxlength="250" placeholder="写下你的想法">' + esc(item.draft || '') + '</textarea>' +
      '<div class="rd-answer-actions">' + button('语音输入', 'paragraph-mic', '', 'mic') +
      '<button type="submit" class="btn primary rd-btn">提交回答</button></div><p role="status" class="rd-answer-status"></p></form></div>' +
    '<div class="rd-clip-footer"><div class="rd-clip-transport">' +
    '<button class="rd-control" type="button" data-rd="previous-paragraph" aria-label="上一段"' + (index === 0 ? ' disabled' : '') + '>' + icon('back', 18) + '</button>' +
    (hasClip ? '<button data-rd="clip-play" class="rd-control rd-clip-toggle" type="button" aria-label="' + (ready ? '重看片段' : '播放片段') + '">' +
      icon(ready ? 'replay' : 'play', 21) + '</button><output class="rd-clip-time">' +
      timestamp(state.clipTime || node.start) + ' / ' + timestamp(ctx.lesson.nodes.at(-1)?.end || 21) + '</output>' : '') + '</div>' +
    (ready ? '<p class="rd-coach-line" role="status">' + esc(coach) + '</p>' +
      '<div class="rd-clip-actions">' +
      (finished ? button(nextLabel, 'next-paragraph', 'primary', 'arrow') :
        button('听示范', 'paragraph-demo', 'rd-outline-dark') +
        button(item.feedback ? '再说一句' : '说一说', 'paragraph-answer', 'primary', 'mic')) + '</div>' : '') +
    '</div></section>';
}

function mountParagraph(page, ctx, state, nodes, bind, cleanup) {
  if (!nodes.length) return;
  const index = clamp(state.paragraphIndex || 0, 0, nodes.length - 1);
  const node = nodes[index];
  const item = state.explanations[node.id] ?? (state.explanations[node.id] = state.paragraphsDone.includes(node.id)
    ? { ready: true, accepted: true, feedback: node.model } : {});
  const clip = page.querySelector('.rd-clip');
  const center = page.querySelector('.rd-clip-center');
  const dock = page.querySelector('.rd-answer-dock');
  const form = page.querySelector('.rd-answer-form');
  const field = page.querySelector('#rd-paragraph-answer');
  const mic = page.querySelector('[data-rd="paragraph-mic"]');
  const status = page.querySelector('.rd-answer-status');
  let recognizer;
  let requestedCoach = false;

  function settleFeedback(feedback, accepted) {
    item.ready = true;
    item.feedback = feedback;
    item.accepted = accepted;
    if (accepted && !state.paragraphsDone.includes(node.id)) {
      state.paragraphsDone.push(node.id);
      state.paragraphDone = state.paragraphsDone.length === nodes.length;
    }
    saveRender(ctx);
    if (page.isConnected) return;
    void ctx.say(feedback);
  }

  function finishedClip() {
    if (!page.isConnected || item.ready && !clip?.paused) return;
    clip?.pause();
    if (clip && Math.abs(clip.currentTime - (node.end - 0.05)) > 0.045) clip.currentTime = node.end - 0.05;
    state.clipTime = node.end;
    if (!item.ready || requestedCoach) {
      item.ready = true;
      const wasRequested = requestedCoach;
      requestedCoach = false;
      saveRender(ctx);
      if (wasRequested && !item.feedback && !item.accepted) void ctx.say((node.readingCue ?? '') + node.question);
    }
  }

  if (clip) {
    function position() {
      const resume = item.ready ? node.end - 0.06 : (state.clipTime ?? node.start);
      clip.currentTime = clamp(resume, node.start, node.end - 0.05);
    }
    bind(clip, 'loadedmetadata', position);
    if (clip.readyState > 0) position();
    bind(clip, 'play', () => {
      center.hidden = true;
      page.querySelector('.rd-clip-toggle').innerHTML = icon('pause', 21);
    });
    bind(clip, 'pause', () => {
      if (!item.ready) center.hidden = false;
      page.querySelector('.rd-clip-toggle').innerHTML = icon(item.ready ? 'replay' : 'play', 21);
      ctx.save();
    });
    let lastSaved = 0;
    bind(clip, 'timeupdate', () => {
      if (!clip.isConnected) return;
      page.querySelector('.rd-clip-time').value = timestamp(clip.currentTime) + ' / ' + timestamp(clip.duration || 21);
      if (clip.currentTime >= node.end && !clip.seeking) {
        finishedClip();
      } else if (!clip.paused) {
        state.clipTime = clip.currentTime;
        if (performance.now() - lastSaved > 700) {
          ctx.save();
          lastSaved = performance.now();
        }
      }
    });
    bind(clip, 'ended', finishedClip);
    bind(clip, 'error', () => {
      if (!item.ready) { item.ready = true; saveRender(ctx); }
    });
    for (const button of page.querySelectorAll('[data-rd="clip-play"]')) {
      button.addEventListener('click', () => {
        if (!clip.paused) {
          clip.pause();
          return;
        }
        if (clip.currentTime >= node.end - 0.15 || clip.currentTime < node.start) clip.currentTime = node.start;
        if (item.ready) {
          item.ready = false;
          page.querySelector('.rd-corner-teacher').hidden = true;
          page.querySelector('.rd-paragraph-mark').hidden = true;
          page.querySelector('.rd-coach-line')?.setAttribute('hidden', '');
          page.querySelector('.rd-clip-actions')?.setAttribute('hidden', '');
          dock.hidden = true;
        }
        requestedCoach = true;
        clip.play().catch(finishedClip);
      });
    }
    cleanup.push(() => clip.pause());
  }

  function goToParagraph(next) {
    if (!nodes[next] || next === index) return;
    ctx.turnPage(Math.sign(next - index), () => {
      ctx.stopSpeech();
      state.paragraphIndex = next;
      state.clipTime = nodes[next].start;
      saveRender(ctx);
    });
  }
  page.querySelector('[data-rd="previous-paragraph"]')?.addEventListener('click', () => {
    if (index > 0) goToParagraph(index - 1);
  });
  page.querySelector('[data-rd="next-paragraph"]')?.addEventListener('click', () => {
    if (index < nodes.length - 1) goToParagraph(index + 1);
    else if (!state.paragraphDone) goToParagraph(nodes.findIndex((entry) => !state.paragraphsDone.includes(entry.id)));
    else ctx.go('courses');
  });
  page.querySelector('[data-rd="paragraph-answer"]')?.addEventListener('click', () => {
    dock.hidden = !dock.hidden;
    if (!dock.hidden) field.focus();
  });
  page.querySelector('[data-rd="paragraph-demo"]')?.addEventListener('click', () => {
    settleFeedback(node.model, true);
  });
  bind(field, 'input', () => { item.draft = field.value; ctx.save(); });
  bind(mic, 'click', () => {
    if (recognizer) {
      recognizer.stop();
      return;
    }
    recognizer = ctx.listen({
      onResult(value) {
        if (!page.isConnected || typeof value !== 'string') return;
        field.value = item.draft = value;
        ctx.save();
      },
      onError() { status.textContent = '暂时听不到语音，可以直接写下想法。'; },
      onEnd() {
        recognizer = null;
        if (page.isConnected) mic.querySelector('span').textContent = '语音输入';
      },
    });
    status.textContent = recognizer ? '正在听…' : '暂时听不到语音，可以直接写下想法。';
    if (recognizer) mic.querySelector('span').textContent = '停止录音';
  });
  cleanup.push(() => recognizer?.abort());
  bind(form, 'submit', (event) => {
    event.preventDefault();
    const value = field.value.trim();
    if (!value) {
      status.textContent = '先说一句或写一句你的想法吧。';
      field.focus();
      return;
    }
    const assessment = gradeAnswer(node, value);
    item.draft = value;
    item.attempts = (item.attempts || 0) + 1;
    if (!node.points?.length || assessment.score >= assessment.max) {
      settleFeedback('你把这段的重点说出来了。' + (node.model ? ' ' + node.model : ''), true);
    } else {
      settleFeedback(item.attempts > 1 ? '我们一起说一遍：' + node.model : node.hint, item.attempts > 1);
    }
  });
}

export function renderReading(ctx) {
  const state = stateOf(ctx);
  if (stagePosition(state.tab) < 0) state.tab = 'video';
  const sentences = state.tab === 'follow' ? collectSentences(ctx.lesson) : [];
  const nodes = state.tab === 'paragraph' ? paragraphNodes(ctx.lesson) : [];
  ctx.root.innerHTML = state.tab === 'follow' ? followMarkup(ctx, state, sentences) :
    state.tab === 'paragraph' ? paragraphMarkup(ctx, state, nodes) : movieMarkup(ctx, state);
  const page = ctx.root.querySelector('.rd-page');
  const controller = new AbortController();
  const cleanup = [];
  const bind = (target, event, handler) =>
    target.addEventListener(event, handler, { signal: controller.signal });
  const lifetime = new MutationObserver(() => {
    if (page.isConnected) return;
    lifetime.disconnect();
    controller.abort();
    cleanup.forEach((operation) => operation());
  });
  lifetime.observe(ctx.root, { childList: true });
  bind(window, 'pagehide', () => {
    ctx.save();
    cleanup.forEach((operation) => operation());
  });
  for (const trigger of page.querySelectorAll('[data-rd="tab"],[data-rd="stage-page"],[data-rd="follow-open"]')) {
    bind(trigger, 'click', () => {
      const tab = trigger.dataset.tab || 'follow';
      turnToStage(ctx, state, tab, {
        lead: trigger.dataset.rd === 'follow-open', focus: trigger === document.activeElement,
      });
    });
  }
  const position = stagePosition(state.tab);
  const move = (step) => () => turnToStage(ctx, state, stages[position + step][0]);
  ctx.bindPages(page, {
    previous: position > 0 ? move(-1) : undefined,
    next: position < stages.length - 1 ? move(1) : undefined,
  });
  page.querySelector('[data-rd="return-course"]')?.addEventListener('click', () => ctx.go('courses'));
  if (state.tab === 'follow') mountFollow(page, ctx, state, sentences, bind, cleanup);
  else if (state.tab === 'paragraph') mountParagraph(page, ctx, state, nodes, bind, cleanup);
  else mountMovie(page, ctx, state, bind, cleanup);
}
