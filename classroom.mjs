import { gradeAnswer } from './engine.mjs';
import { esc, header, icon, teacherArt } from './ui.mjs';
import { getCultureLesson, classroomCulture } from './classroom-content.mjs';
import { renderClassroomBoard } from './classroom-board.mjs';
import { createReviewSteps, createTopicSteps, createCultureSteps } from './classroom-steps.mjs';
import { renderTeachingBoard, mountTeachingBoard, queueBoardPlayback } from './classroom-playback.mjs';
import {
  authorBoardFields, readAuthorBoard, bindAuthorBoard, authorCultureNav,
  cultureEditor, readCulture, bindCulture, defaultCultureDraft,
} from './classroom-author.mjs';

const nextIcon = () => icon('arrow', 18);
const button = (label, action, primary = false) =>
  `<button class="btn${primary ? ' primary' : ''}" type="button" data-cl-action="${action}">${esc(label)}</button>`;
const classroomPageActions = ['next-review', 'next-topic', 'next-replay-topic', 'quiz', 'culture-quiz'];
const classroomPageSelector = classroomPageActions.map((action) => `[data-cl-action="${action}"]:enabled`).join(', ');
const waterEvidenceArt = 'media/classroom-water-evidence.webp';
const waterCauseArt = 'media/classroom-water-cause.webp';

function teachingImage(source) {
  if (source === 'media/paper-boat-2.webp') return waterEvidenceArt;
  if (source === 'media/paper-boat-3.webp') return waterCauseArt;
  return source;
}

function imageFor(question) {
  const segment = question.evidence?.at(-1) || 'p2';
  return teachingImage(`media/paper-boat-${segment.slice(-1)}.webp`);
}

function evidenceFor(lesson, question) {
  return lesson.paragraphs.filter((line) => question.evidence?.includes(line.id)).map((line) => line.text);
}

function defaultTopic(lesson, topic) {
  if (topic.id === 'evidence') {
    const upperGrades = lesson.grades.includes(5);
    const after = upperGrades ? '浅得露出石子' : '只剩一层浅水';
    return {
      method: '比较落叶前后两处水位',
      image: 'media/paper-boat-2.webp',
      annotations: [{ label: '落叶前', text: '水越积越高' }, { label: '落叶后', text: after }],
      conclusion: '水流受阻',
      quizEnabled: true,
      quiz: {
        question: '哪组线索能说明水沟堵住了？',
        options: ['落叶前积水，落叶后水浅', '纸船是黄色的，地上有落叶'],
        correct: 0,
        feedback: '前面水积得高，后面却只有浅水，两处合起来说明水流受阻。',
      },
    };
  }
  if (topic.id === 'find') {
    return {
      method: '看清题目问什么，再回原文找答案',
      image: 'media/paper-boat-1.webp',
      annotations: [{ label: '题目问', text: '纸船放在哪里' }, { label: '原文写', text: '花园边的小水沟' }],
      conclusion: '从原文找地点',
      quizEnabled: true,
      quiz: {
        question: '林溪把纸船放在哪里？',
        options: ['花园边的小水沟', '花园旁的石头上'],
        correct: 0,
        feedback: '第一段写着林溪把纸船放进花园边的小水沟，读到这一句就能找到答案。',
      },
    };
  }
  const advanced = lesson.grades.includes(5);
  return {
    method: topic.method,
    image: 'media/paper-boat-3.webp',
    annotations: advanced
      ? [{ label: '先观察', text: '比较两边的水位' }, { label: '再动手', text: '拨开堵水的落叶' }]
      : [{ label: '做法', text: '拨开挡水的落叶' }, { label: '变化', text: '水重新流起来' }],
    conclusion: advanced ? '先找原因，再解决' : '纸船顺水过弯',
    quizEnabled: true,
    quiz: advanced
      ? { question: '林溪的做法，最值得学的是哪一步？', options: ['先找到挡水的原因', '看到船停就直接推船'], correct: 0, feedback: '林溪先比较水位，找到挡水的落叶，再处理真正的原因。' }
      : { question: '哪个顺序把原因和结果说清楚了？', options: ['拨开落叶 → 水开始流 → 纸船过弯', '纸船过弯 → 落叶堵住水沟'], correct: 0, feedback: '先拨开落叶，水才重新流起来，纸船也才能过弯。' },
  };
}

const reviewDraft = (question) => ({ explanation: question.explanation, hint: question.hint, model: question.model });

function classState(ctx, report) {
  const key = `${report.id}:${report.submittedAt || ''}`;
  const old = ctx.state.classroom;
  if (!old || old.reportKey !== key) {
    ctx.state.classroom = {
      reportKey: key,
      complete: false,
      phase: 'review',
      reviewIndex: 0,
      topicIndex: 0,
      review: {},
      topics: {},
    };
    ctx.save();
  }
  const state = ctx.state.classroom;
  if (!state.materials) {
    state.materials = structuredClone({
      questions: Object.fromEntries(ctx.lesson.questions.map((question) => [
        question.id, ctx.author?.reviewApproved?.[question.id] || reviewDraft(question),
      ])),
      topics: Object.fromEntries(ctx.lesson.topics.map((topic) => [
        topic.id, ctx.author?.approved?.[topic.id] || defaultTopic(ctx.lesson, topic),
      ])),
    });
    ctx.save();
  }
  if (!Object.hasOwn(state.materials, 'culture')) {
    state.materials.culture = structuredClone(classroomCulture(ctx.lesson.id, ctx.author));
    ctx.save();
  }
  return state;
}

function stageBar(phase, hasCulture, demo) {
  const stages = [['review', '逐题精讲'], ['topics', '考点精讲']];
  if (hasCulture) stages.push(['culture', '文化常识']);
  return `<ol class="cl-stage" aria-label="课堂进度">${stages.map(([id, label]) =>
    `<li${phase === id ? ' aria-current="step"' : ''}>${demo ? `<a href="#/demo/${id}" data-demo-chapter="${id}">${label}</a>` : label}</li>`).join('<li aria-hidden="true" class="cl-stage-arrow">›</li>')}</ol>`;
}

function classHeader(ctx, phase, back = 'courses', hasCulture = Boolean(ctx.state.classroom?.materials?.culture)) {
  return header({
    title: ctx.demo ? 'AI 精讲体验' : 'AI 精讲',
    back: ctx.demo ? 'courses' : back,
    middle: esc(ctx.lesson.title),
    right: stageBar(phase, hasCulture, ctx.demo),
  });
}

function board(draft) {
  const lines = draft.annotations.map(({ label, text }) =>
    `<div class="cl-evidence-line"><span>${esc(label)}</span><mark>${esc(text)}</mark></div>`).join('');
  return `<div class="cl-board">
    <img class="cl-board-art" src="${esc(teachingImage(draft.image))}" alt="本考点对应的故事关键画面">
    <div class="cl-diagram"><div class="cl-diagram-lines">${lines}</div>
      <div class="cl-diagram-arrow" aria-hidden="true">${nextIcon()}</div><strong class="cl-conclusion">${esc(draft.conclusion)}</strong>
    </div>
  </div>`;
}

function presenter(text, controls, actions = '') {
  return `<div class="cl-presenter"><div class="cl-speechbar" aria-live="polite">
    <button type="button" class="cl-speak" data-cl-action="speak" aria-label="听老师讲">${icon('sound', 19)}</button>
    <div data-cl-speech class="cl-speech">${esc(text)}</div>
    ${controls}
  </div>${actions}<div class="cl-teacher">${teacherArt()}</div></div>`;
}

function finishText(phase, state, lesson) {
  if (phase === 'review') return state.reviewIndex + 1 < lesson.questions.length ? '下一题' : '开始考点精讲';
  if (state.topicIndex + 1 < lesson.topics.length) return '下一个考点';
  return state.materials.culture ? '继续学文化常识' : '完成精讲';
}

function selectionText(question, result) {
  const choice = question.options?.find((option) => option.id === result.answer);
  if (choice) {
    const index = question.options.indexOf(choice);
    return `${String.fromCharCode(65 + index)}. ${choice.text}`;
  }
  return result.answer || '这道题暂时没有作答';
}

const usesWaterContrast = (question) =>
  question.points?.some(({ id }) => id === 'water-before') && question.points.some(({ id }) => id === 'water-after');

function reviewPrompt(question, result, config) {
  if (result.score === result.max) return config.explanation;
  if (usesWaterContrast(question)) {
    const before = result.matched.some(({ id }) => id === 'water-before');
    const after = result.matched.some(({ id }) => id === 'water-after');
    if (before && !after) return '你找到了前面的线索。落叶后面的水呢？';
    if (after && !before) return '你看到了后面的水很浅。再看落叶前面，水是什么样的？';
  }
  return result.matched.length ? `你已经抓住一部分线索。${config.hint}` : config.hint;
}

function reviewSlide(ctx, state, report, index, replay) {
  const question = ctx.lesson.questions[index];
  const result = report.results.find((item) => item.id === question.id) || report.results[index];
  const current = state.review[question.id];
  const config = state.materials.questions[question.id];
  const done = replay || result.score === result.max || ['passed', 'model'].includes(current?.outcome);
  const feedback = current?.feedback || (replay ? config.explanation : reviewPrompt(question, result, config));
  const label = replay && index + 1 === ctx.lesson.questions.length
    ? '继续看考点'
    : finishText('review', { ...state, reviewIndex: index }, ctx.lesson);
  const controls = done ? button(label, 'next-review', true)
    : `<div class="cl-answer-actions">${button('说一说', 'speak-answer', true)}${button('写一写', 'write-answer')}${button('听示范', 'model')}</div>`;
  const image = imageFor(question);
  const steps = createReviewSteps(ctx.lesson, question, result, config, { ...current, feedback }, { replay });
  const status = replay ? 'replay' : current?.outcome || 'initial';
  const lessonBoard = renderTeachingBoard(ctx, state, `review:${question.id}:${status}`, {
    mode: 'board', title: question.prompt, subtitle: `第 ${index + 1} 题 / 共 ${ctx.lesson.questions.length} 题`,
    art: { src: image, alt: '这道题对应的故事场景' }, steps, controls, speech: feedback,
  }, { replay, openAtEnd: !replay && Boolean(current) });
  const detail = `<div class="cl-review-note"><span>${ctx.demo ? '示例作答' : '你的原答'}</span><p>${esc(selectionText(question, result))}</p>
    <details class="cl-evidence"><summary>看原文</summary><div class="cl-source-text">${evidenceFor(ctx.lesson, question).map((line) => `<p>${esc(line)}</p>`).join('')}</div></details>
  </div>`;
  const composer = done ? '' : `<form class="cl-compose" hidden><label class="sr-only" for="cl-answer">你的回答</label>
    <input id="cl-answer" name="answer" autocomplete="off" maxlength="240" placeholder="说说你找到的线索" required>
    <button class="btn primary" type="submit">发给老师</button></form>`;
  return `${classHeader(ctx, 'review', replay ? 'report' : 'courses')}
    <section class="cl-stage-body cl-dynamic-room" aria-label="逐题精讲" data-cl-review="${esc(state.reportKey + ':' + question.id)}">
      ${detail}${lessonBoard}${composer}
    </section>`;
}

function quizContent(draft, turn, image, alt = '随堂题对应的故事场景') {
  const checked = turn.step === 'graded';
  return `<div class="cl-quiz">
    ${image ? `<img class="cl-board-art" src="${esc(image)}" alt="${esc(alt)}">` : ''}
    <div class="cl-quiz-body"><h2>${esc(draft.quiz.question)}</h2>
      <div class="cl-choices">${draft.quiz.options.map((option, index) => {
        const className = checked && index === draft.quiz.correct ? ' correct' : checked && index === turn.selected ? ' reconsider' : '';
        return `<button type="button" class="cl-choice${className}" data-cl-choice="${index}"${checked ? ' disabled' : ''}><span>${String.fromCharCode(65 + index)}</span>${esc(option)}${checked && index === draft.quiz.correct ? '<span class="cl-choice-check" aria-label="正确答案">✓</span>' : ''}</button>`;
      }).join('')}</div>
    </div>
  </div>`;
}

function topicSlide(ctx, state, index, replay) {
  const topic = ctx.lesson.topics[index];
  const draft = state.materials.topics[topic.id];
  const turn = replay || !draft.quizEnabled ? { step: 'board' } : state.topics[topic.id] || { step: 'board' };
  const inQuiz = turn.step !== 'board';
  const finished = turn.step === 'graded';
  const action = replay ? button(finishText('topics', { ...state, topicIndex: index }, ctx.lesson).replace('完成精讲', '返回练习报告'), 'next-replay-topic', true)
    : !draft.quizEnabled || finished ? button(finishText('topics', state, ctx.lesson), 'next-topic', true)
      : !inQuiz ? button('试一题', 'quiz', true) : '';
  const speech = finished
    ? `${turn.selected === draft.quiz.correct ? '' : '回到板书里的线索再想一想。'}${draft.quiz.feedback}`
    : inQuiz ? '看看哪组线索能支持这个判断。' : draft.method;
  const articleArt = teachingImage(draft.image);
  const content = inQuiz
    ? `<div class="cl-slide-head"><span class="cl-counter">随堂题</span><h1>${esc(topic.title)}</h1></div>
       ${quizContent(draft, turn, articleArt)}${presenter(speech, action)}`
    : renderTeachingBoard(ctx, state, `topics:${topic.id}`, {
      mode: 'map', title: topic.title, subtitle: `考点 ${index + 1} / ${ctx.lesson.topics.length}`,
      art: { src: articleArt, alt: '本考点对应的故事场景' }, steps: createTopicSteps(ctx.lesson, topic, draft), controls: action,
    }, { replay });
  return `${classHeader(ctx, 'topics', replay ? 'report' : 'courses')}
    <section class="cl-stage-body cl-dynamic-room" aria-label="考点精讲">${content}</section>`;
}

function cultureSlide(ctx, state, replay) {
  const culture = state.materials.culture;
  const turn = replay ? { step: 'board' } : state.culture || { step: 'board' };
  const boardAction = replay ? button('返回练习报告', 'return-report', true)
    : culture.quiz ? button('试一题', 'culture-quiz', true) : button('完成精讲', 'finish-class', true);
  const quiz = culture.quiz;
  const feedback = turn.selected === quiz?.correctIndex ? quiz?.feedback : quiz?.correction || quiz?.feedback;
  const content = turn.step === 'board' ? renderTeachingBoard(ctx, state, 'culture', {
    mode: 'board', title: culture.title, subtitle: culture.eyebrow || '文化常识', steps: createCultureSteps(culture),
    art: { ...culture.image, fit: 'contain' }, controls: boardAction,
  }, { replay }) : `<div class="cl-slide-head"><span class="cl-counter">随堂题</span><h1>${esc(culture.title)}</h1></div>
    ${quizContent({ quiz: { question: quiz.prompt, options: quiz.choices, correct: quiz.correctIndex } }, turn, culture.image?.src, culture.image?.alt)}
    ${presenter(turn.step === 'graded' ? feedback : quiz.prompt, turn.step === 'graded' ? button('完成精讲', 'finish-class', true) : '')}`;
  return `${classHeader(ctx, 'culture', replay ? 'report' : 'courses')}<section class="cl-stage-body cl-dynamic-room cl-culture" aria-label="文化常识">${content}</section>`;
}

function emptyClass(ctx) {
  return `${classHeader(ctx, 'review')}<section class="cl-empty"><h1>做完练习，再来精讲</h1>
    <p>老师会根据你刚才的作答，一道一道带你看。</p><button class="btn primary" type="button" data-cl-action="start-practice">去做练习</button></section>`;
}

function completeClass(ctx) {
  const culture = ctx.state.classroom.materials.culture;
  if (ctx.demo) return `${classHeader(ctx, culture ? 'culture' : 'topics')}<section class="cl-empty">
    <span class="cl-complete-mark" aria-hidden="true">✓</span><h1>课堂体验已完成</h1>
    <a href="#/courses" class="btn primary">返回课程目录</a></section>`;
  return `${classHeader(ctx, culture ? 'culture' : 'topics', 'report')}<section class="cl-empty"><span class="cl-complete-mark" aria-hidden="true">✓</span>
    <h1>本节 AI 精讲已完成</h1><p>可以在练习报告里回看每道题的讲解。</p>
    <div class="cl-complete-actions">${button('回到练习报告', 'return-report', true)}
      ${culture ? '<a href="#/class/culture" class="btn">回看文化常识</a>' : ''}</div></section>`;
}

function announce(ctx, text) {
  if (text) void ctx.say(text);
}

function requestCoach(ctx, question, result, reply, turn, state) {
  if (!ctx.live || !ctx.coach) return;
  void ctx.coach({
    kind: 'review',
    question: question.prompt,
    answer: reply,
    evidence: evidenceFor(ctx.lesson, question),
    target: result.missing.map((point) => point.label),
    fallback: turn.feedback,
    outcome: turn.outcome,
    originalAnswer: selectionText(question, result),
  }).then((text) => {
    if (!text || state.review[question.id] !== turn) return;
    turn.feedback = text;
    ctx.save();
    const screen = ctx.root.querySelector('[data-cl-review]');
    const content = screen?.querySelector('[data-cl-speech]');
    if (content && screen.dataset.clReview === `${state.reportKey}:${question.id}`
      && screen.querySelector('.cl-answer-actions, [data-cl-action="next-review"]') && !content.querySelector('.cl-listening')) {
      content.textContent = text;
      announce(ctx, text);
    }
  }).catch(() => {});
}

function saveReviewAnswer(ctx, state, question, result, value, forceModel = false) {
  const reply = value.trim();
  if (!reply && !forceModel) return;
  const config = state.materials.questions[question.id];
  const current = state.review[question.id];
  const supplements = current?.replies || [];
  const replies = reply ? [...supplements, reply] : supplements;
  const combined = [question.options ? '' : result.answer, ...replies].filter(Boolean).join('。');
  const assessed = gradeAnswer({ points: question.points }, combined);
  let outcome = 'hint';
  let feedback = config.hint;
  if (!forceModel && assessed.score === assessed.max) {
    outcome = 'passed';
    feedback = usesWaterContrast(question) ? '两边的水都说到了，答案就完整了。' : '这回把关键线索说清楚了，我们接着看下一题。';
  } else if (forceModel || replies.length >= 2) {
    outcome = 'model';
    feedback = config.model;
  }
  const turn = { replies, reply: reply || current?.reply || '', feedback, outcome };
  state.review[question.id] = turn;
  delete state.boardPositions?.[`review:${question.id}:${outcome}`];
  ctx.save();
  queueBoardPlayback(ctx, state);
  ctx.render();
  requestCoach(ctx, question, result, turn.reply, turn, state);
}

function setupReview(ctx, state, report, index, replay) {
  const question = ctx.lesson.questions[index];
  const result = report.results.find((item) => item.id === question.id) || report.results[index];
  const composer = ctx.root.querySelector('.cl-compose');
  let recording = null;
  let listening = false;
  let spoken = '';
  let voiceSettled = false;

  function openComposer(note) {
    const controls = ctx.root.querySelector('.cl-answer-actions');
    if (!composer || !controls?.isConnected) return;
    if (note) ctx.root.querySelector('[data-cl-speech]').textContent = note;
    composer.hidden = false;
    composer.querySelector('input').focus();
  }

  function endVoice() {
    if (voiceSettled || !composer?.isConnected) return;
    voiceSettled = true;
    listening = false;
    if (spoken.trim()) {
      saveReviewAnswer(ctx, state, question, result, spoken);
      return;
    }
    renderVoiceActions(false);
    openComposer('这次没有听清，可以写一写你找到的线索。');
  }

  function renderVoiceActions(active) {
    const controls = ctx.root.querySelector('.cl-answer-actions');
    if (!controls) return;
    const speech = ctx.root.querySelector('[data-cl-speech]');
    controls.innerHTML = active
      ? button('说完了', 'stop-answer', true)
      : `${button('说一说', 'speak-answer', true)}${button('写一写', 'write-answer')}${button('听示范', 'model')}`;
    if (active && speech) speech.innerHTML = `<span class="cl-listening">${icon('mic', 19)} 正在听 <span class="cl-voice-meter" aria-hidden="true"></span></span>`;
  }

  function startVoice() {
    ctx.stopSpeech();
    voiceSettled = false;
    spoken = '';
    listening = true;
    recording = ctx.listen({
      onResult: (text) => { if (typeof text === 'string') spoken = text; },
      onError: () => {
        if (voiceSettled || !composer?.isConnected) return;
        voiceSettled = true;
        listening = false;
        renderVoiceActions(false);
        openComposer('语音暂时不可用，可以写一写。');
      },
      onEnd: endVoice,
    });
    if (!recording) {
      listening = false;
      openComposer('可以写下你找到的线索。');
      return;
    }
    if (!voiceSettled) renderVoiceActions(true);
  }

  composer?.addEventListener('submit', (event) => {
    event.preventDefault();
    saveReviewAnswer(ctx, state, question, result, new FormData(composer).get('answer')?.toString() || '');
  });

  return (action) => {
    if (action === 'speak-answer' && !listening) startVoice();
    if (action === 'write-answer') openComposer();
    if (action === 'stop-answer' && recording) recording.stop();
    if (action === 'model') saveReviewAnswer(ctx, state, question, result, '', true);
    if (action !== 'next-review') return;
    queueBoardPlayback(ctx, state);
    if (replay) {
      ctx.go(index + 1 < ctx.lesson.questions.length ? `class/${index + 2}` : ctx.lesson.topics.length ? 'class/topic-1' : state.materials.culture ? 'class/culture' : 'report');
      return;
    }
    if (state.reviewIndex + 1 < ctx.lesson.questions.length) state.reviewIndex += 1;
    else if (ctx.lesson.topics.length) state.phase = 'topics';
    else finishTopics(state);
    ctx.save();
    ctx.render();
  };
}

function finishClass(state) {
  state.complete = true;
  state.phase = 'complete';
}

function finishTopics(state) {
  if (state.materials.culture) state.phase = 'culture';
  else finishClass(state);
}

function setupTopic(ctx, state, index, replay) {
  const topic = ctx.lesson.topics[index];
  const draft = state.materials.topics[topic.id];
  const turn = state.topics[topic.id] || { step: 'board' };

  return (action, choice) => {
    if (replay) {
      if (action === 'next-replay-topic') {
        const next = index + 1 < ctx.lesson.topics.length ? `class/topic-${index + 2}` : state.materials.culture ? 'class/culture' : 'report';
        if (next !== 'report') queueBoardPlayback(ctx, state);
        ctx.go(next);
      }
      return;
    }
    if (action === 'quiz' && draft.quizEnabled) {
      ctx.stopSpeech();
      state.topics[topic.id] = { step: 'quiz' };
      ctx.save();
      ctx.render();
      announce(ctx, draft.quiz.question);
      return;
    } else if (choice !== undefined && turn.step === 'quiz') {
      state.topics[topic.id] = { step: 'graded', selected: choice };
      ctx.save();
      ctx.render();
      announce(ctx, ctx.root.querySelector('[data-cl-speech]')?.textContent);
      return;
    } else if (action === 'next-topic') {
      if (index + 1 < ctx.lesson.topics.length) state.topicIndex += 1;
      else finishTopics(state);
      if (!state.complete) queueBoardPlayback(ctx, state);
    } else return;
    ctx.save();
    ctx.render();
  };
}

function setupCulture(ctx, state) {
  const quiz = state.materials.culture.quiz;
  return (action, choice) => {
    if (action === 'culture-quiz' && quiz) state.culture = { step: 'quiz' };
    else if (choice !== undefined && state.culture?.step === 'quiz') state.culture = { step: 'graded', selected: choice };
    else if (action === 'finish-class') finishClass(state);
    else return;
    ctx.stopSpeech();
    ctx.save();
    ctx.render();
    if (!state.complete) announce(ctx, ctx.root.querySelector('[data-cl-speech]')?.textContent);
  };
}

export function renderClassroom(ctx) {
  const report = ctx.state.practice?.report;
  let handle = () => {};
  let handleBoard;
  if (!report) {
    ctx.root.innerHTML = emptyClass(ctx);
  } else {
    const state = classState(ctx, report);
    const replayQuestion = state.complete && /^\d+$/.test(ctx.parameter ?? '')
      ? Number(ctx.parameter) - 1 : -1;
    const replayTopic = state.complete && /^topic-\d+$/.test(ctx.parameter ?? '')
      ? Number(ctx.parameter.split('-')[1]) - 1 : -1;
    if (replayQuestion >= 0 && replayQuestion < ctx.lesson.questions.length) {
      ctx.root.innerHTML = reviewSlide(ctx, state, report, replayQuestion, true);
      handle = setupReview(ctx, state, report, replayQuestion, true);
    } else if (replayTopic >= 0 && replayTopic < ctx.lesson.topics.length) {
      ctx.root.innerHTML = topicSlide(ctx, state, replayTopic, true);
      handle = setupTopic(ctx, state, replayTopic, true);
    } else if (state.complete && ctx.parameter === 'culture' && state.materials.culture) {
      ctx.root.innerHTML = cultureSlide(ctx, state, true);
    } else if (state.complete) ctx.root.innerHTML = completeClass(ctx);
    else if (state.phase === 'culture' && state.materials.culture) {
      ctx.root.innerHTML = cultureSlide(ctx, state, false);
      handle = setupCulture(ctx, state);
    } else if (state.phase === 'topics') {
      ctx.root.innerHTML = topicSlide(ctx, state, state.topicIndex, false);
      handle = setupTopic(ctx, state, state.topicIndex, false);
    } else {
      ctx.root.innerHTML = reviewSlide(ctx, state, report, state.reviewIndex, false);
      handle = setupReview(ctx, state, report, state.reviewIndex, false);
    }
    handleBoard = mountTeachingBoard(ctx, state);
  }
  const content = ctx.root.querySelector('.cl-stage-body, .cl-empty');
  if (ctx.demo) {
    const stage = ctx.root.querySelector('.cl-stage');
    stage.addEventListener('click', (event) => {
      const chapter = event.target.closest('[data-demo-chapter]');
      if (!chapter) return;
      event.preventDefault();
      const links = Array.from(stage.querySelectorAll('[data-demo-chapter]'));
      const direction = Math.sign(links.indexOf(chapter) - links.indexOf(stage.querySelector('[aria-current] a')));
      const openChapter = () => {
        if (stage.isConnected) ctx.openDemoChapter(chapter.dataset.demoChapter);
      };
      if (direction && ctx.turnPage) ctx.turnPage(direction, openChapter);
      else openChapter();
    });
  }
  function activate(target, moveFocus = true) {
    if (!target) return;
    if (handleBoard?.(target, { moveFocus })) return;
    const action = target.dataset.clAction;
    if (action === 'return-report') ctx.go('report');
    else if (action === 'start-practice') ctx.go('practice');
    else if (action === 'speak') announce(ctx, ctx.root.querySelector('[data-cl-speech]')?.textContent || '');
    else if (ctx.turnPage && classroomPageActions.includes(action)) {
      ctx.turnPage(1, () => {
        if (content.isConnected) handle(action);
      });
    }
    else handle(action, target.hasAttribute('data-cl-choice') ? Number(target.dataset.clChoice) : undefined);
  }

  function swipeTarget(action) {
    return content.querySelector(`[data-board-action="${action}"]:enabled`)
      || (action === 'next' ? content.querySelector(classroomPageSelector) : null);
  }

  const interactionOpen = () => content.querySelector('.cl-compose:not([hidden]), .cl-listening, .cl-evidence[open]');

  function swipe(action) {
    if (!interactionOpen()) activate(swipeTarget(action), false);
  }

  ctx.bindPages?.(content, {
    previous: swipeTarget('previous') ? () => swipe('previous') : undefined,
    next: swipeTarget('next') ? () => swipe('next') : undefined,
    previewFold: (direction) => direction === 1 && !interactionOpen()
      && Boolean(swipeTarget('next')?.hasAttribute('data-cl-action')),
  });
  content.addEventListener('click', (event) => {
    activate(event.target.closest('[data-cl-action], [data-cl-choice], [data-board-action], [data-board-step]'));
  });
}

function labelInput(label, name, value) {
  return `<label class="au-edit-row"><span>${esc(label)}</span><input maxlength="180" name="${name}" value="${esc(value)}"></label>`;
}

function topicEditor(topic, draft, approved, dirty) {
  const status = dirty ? '草稿 · 待确认' : approved ? '已确认' : '待确认';
  return `<form class="au-editor" data-au-topic>
    <div class="au-editor-heading"><h1>${esc(topic.title)}</h1><span class="au-status" data-au-status>${status}</span></div>
    ${labelInput('讲解要点', 'method', draft.method)}
    ${authorBoardFields(draft.boardSteps)}
    <div class="au-board-row"><strong>课件板书</strong><div><div data-au-board>${board(draft)}</div>
      <details class="au-annotations"><summary>调整标注</summary><div class="au-marker-fields">
        ${draft.annotations.map(({ label, text }, index) => `<div class="au-marker">${labelInput('标注', `label-${index}`, label)}${labelInput('内容', `text-${index}`, text)}</div>`).join('')}
        ${labelInput('结论', 'conclusion', draft.conclusion)}
      </div></details>
    </div></div>
    <div class="au-quiz-row"><label class="au-switch"><span>小随堂题</span><input type="checkbox" name="quiz-enabled" role="switch"${draft.quizEnabled ? ' checked' : ''}></label>
      <fieldset class="au-quiz-fields"${draft.quizEnabled ? '' : ' disabled'}>
        <legend class="sr-only">小随堂题</legend>
        <label class="sr-only" for="au-question">随堂题题干</label><input id="au-question" maxlength="150" name="quiz-question" value="${esc(draft.quiz.question)}">
        <div class="au-options">
          ${draft.quiz.options.map((option, index) => `<div class="au-option"><input aria-label="将 ${String.fromCharCode(65 + index)} 设为正确答案" type="radio" name="quiz-correct" value="${index}"${draft.quiz.correct === index ? ' checked' : ''}><span>${String.fromCharCode(65 + index)}.</span><input name="quiz-option-${index}" aria-label="选项 ${String.fromCharCode(65 + index)}" maxlength="120" value="${esc(option)}"></div>`).join('')}
        </div>
        <details class="au-annotations"><summary>调整即时讲解</summary>${labelInput('讲解', 'quiz-feedback', draft.quiz.feedback)}</details>
      </fieldset>
    </div>
    <div class="au-editor-actions"><button class="btn" type="button" data-au-action="preview">预览课堂</button><button class="btn primary" type="submit">确认本考点</button></div>
  </form>`;
}

function reviewEditor(question, draft, status, index) {
  return `<form class="au-editor" data-au-review><div class="au-editor-heading"><span class="cl-counter">第 ${index + 1} 题</span><h1>${esc(question.prompt)}</h1><span class="au-status" data-au-status>${esc(status)}</span></div>
    ${labelInput('讲解要点', 'explanation', draft.explanation)}${labelInput('追问提示', 'hint', draft.hint)}${labelInput('老师示范', 'model', draft.model)}
    ${authorBoardFields(draft.boardSteps)}
    <div class="au-editor-actions"><button class="btn" type="button" data-au-action="preview">预览课堂</button><button class="btn primary" type="submit">确认本题</button></div>
  </form>`;
}

function authorState(ctx) {
  const store = ctx.author;
  store.drafts ||= {};
  store.approved ||= {};
  store.reviewDrafts ||= {};
  store.reviewApproved ||= {};
  return store;
}

function sameDraft(left, right) {
  return JSON.stringify(left) === JSON.stringify(right);
}

function readTopic(form, fallback) {
  const string = (name, old) => form.elements.namedItem(name)?.value.trim() || old;
  return {
    method: string('method', fallback.method),
    boardSteps: readAuthorBoard(form, fallback),
    image: fallback.image,
    annotations: fallback.annotations.map(({ label, text }, index) => ({
      label: string(`label-${index}`, label),
      text: string(`text-${index}`, text),
    })),
    conclusion: string('conclusion', fallback.conclusion),
    quizEnabled: form.elements.namedItem('quiz-enabled').checked,
    quiz: {
      question: string('quiz-question', fallback.quiz.question),
      options: fallback.quiz.options.map((option, index) => string(`quiz-option-${index}`, option)),
      correct: Number(form.elements.namedItem('quiz-correct').value),
      feedback: string('quiz-feedback', fallback.quiz.feedback),
    },
  };
}

function readReview(form, fallback) {
  const fields = ['explanation', 'hint', 'model'].map((key) => [key, form.elements.namedItem(key).value.trim() || fallback[key]]);
  return { ...Object.fromEntries(fields), boardSteps: readAuthorBoard(form, fallback) };
}

function materialBody(lesson, name) {
  if (name === 'text') return lesson.paragraphs.map((p) => `<p>${esc(p.text)}</p>`).join('');
  if (name === 'topics') return `<ul>${lesson.topics.map((topic) => `<li>${esc(topic.title)}</li>`).join('')}</ul>`;
  return `<ol>${lesson.questions.map((q) => `<li><strong>${esc(q.prompt)}</strong>${name === 'explanations' ? `<p>${esc(q.explanation)}</p>` : ''}</li>`).join('')}</ol>`;
}

function materialBar(lesson) {
  return `<div class="au-materials"><strong>本课素材</strong>
    <button type="button" data-au-material="text">课文原文</button>
    <button type="button" data-au-material="questions">练习 ${lesson.questions.length} 题</button>
    <button type="button" data-au-material="explanations">教研解析</button>
    <button type="button" data-au-material="topics">考点 ${lesson.topics.length} 个</button>
  </div>`;
}

function authorNav(ctx, selection) {
  const { lesson } = ctx;
  const { type, id } = selection;
  return `<nav class="au-nav" aria-label="课堂顺序"><h2>课堂顺序</h2>
    <button type="button" class="au-nav-head" data-au-select="review:${esc(lesson.questions[0].id)}"><span>1</span>逐题精讲<small>${lesson.questions.length} 题</small></button>
    ${type === 'review' ? lesson.questions.map((question, index) => `<button type="button" data-au-select="review:${esc(question.id)}"${question.id === id ? ' aria-current="page"' : ''}>第 ${index + 1} 题　${esc(question.prompt)}</button>`).join('') : ''}
    <button type="button" class="au-nav-head" data-au-select="topics:${esc(lesson.topics[0].id)}"><span>2</span>考点精讲<small>${lesson.topics.length} 个</small></button>
    ${lesson.topics.map((topic) => `<button type="button" data-au-select="topics:${esc(topic.id)}"${type === 'topics' && topic.id === id ? ' aria-current="page"' : ''}>${esc(topic.title)}</button>`).join('')}
    ${authorCultureNav(ctx, selection)}
  </nav>`;
}

function authorDialog(ctx, title, content) {
  const dialog = ctx.root.querySelector('.au-dialog');
  const dialogContent = dialog.querySelector('[data-au-dialog-content]');
  dialog.querySelector('h2').textContent = title;
  dialogContent.innerHTML = content;
  dialog.showModal();
  return dialogContent;
}

function selectAuthor(lesson, store) {
  if (store.selection?.type === 'culture') return store.selection;
  if (store.selection?.type === 'review' && lesson.questions.some(({ id }) => id === store.selection.id)) return store.selection;
  if (store.selection?.type === 'topics' && lesson.topics.some(({ id }) => id === store.selection.id)) return store.selection;
  return { type: 'topics', id: lesson.topics[0].id };
}

async function draftLesson(ctx, store) {
  for (const item of ctx.lesson.topics) store.drafts[item.id] ||= structuredClone(store.approved[item.id] || defaultTopic(ctx.lesson, item));
  for (const item of ctx.lesson.questions) store.reviewDrafts[item.id] ||= structuredClone(store.reviewApproved[item.id] || reviewDraft(item));
  const selection = selectAuthor(ctx.lesson, store);
  const item = ctx.lesson.topics.find(({ id }) => selection.type === 'topics' && id === selection.id);
  ctx.saveAuthor();
  ctx.render();
  if (!item || !ctx.live || !ctx.coach) return;
  const draft = store.drafts[item.id];
  const oldText = draft.method;
  const text = await ctx.coach({
    kind: 'topics',
    outcome: 'explain',
    question: item.question,
    evidence: ctx.lesson.paragraphs.map((paragraph) => paragraph.text),
    target: item.points.map((point) => point.label),
    answer: '',
    fallback: oldText,
  }).catch(() => null);
  if (text && store.drafts[item.id] === draft && draft.method === oldText) {
    draft.method = text;
    ctx.saveAuthor();
    const screen = ctx.root.querySelector('.au-workspace');
    if (screen?.dataset.auLesson === ctx.lesson.id && store.selection?.id === item.id) {
      const input = ctx.root.querySelector('[name="method"]');
      if (input && input.value === oldText && document.activeElement !== input) input.value = text;
    }
  }
}

function previewAuthorSteps(ctx, options) {
  const preview = authorDialog(ctx, '课堂预览', '');
  let index = 0;
  const paint = () => {
    preview.innerHTML = renderClassroomBoard({ ...options, index, unlockedIndex: options.steps.length - 1 });
  };
  paint();
  preview.onclick = (event) => {
    const target = event.target.closest('[data-board-action], [data-board-step]');
    if (!target) return;
    if (target.dataset.boardAction === 'play') {
      announce(ctx, options.steps[index].narration || options.steps[index].body);
      return;
    }
    ctx.stopSpeech();
    index = target.hasAttribute('data-board-step') ? Number(target.dataset.boardStep)
      : index + (target.dataset.boardAction === 'next' ? 1 : -1);
    paint();
  };
  preview.closest('dialog').onclose = () => {
    preview.onclick = null;
    ctx.stopSpeech();
  };
  return preview;
}

export function renderAuthor(ctx) {
  const store = authorState(ctx);
  const selection = ctx.parameter === 'culture' ? { type: 'culture', id: 'extension' } : selectAuthor(ctx.lesson, store);
  store.selection = selection;
  const isReview = selection.type === 'review';
  const isCulture = selection.type === 'culture';
  const text = isReview ? ctx.lesson.questions.find(({ id }) => id === selection.id) : ctx.lesson.topics.find(({ id }) => id === selection.id);
  const draftMap = isReview ? store.reviewDrafts : store.drafts;
  const approvedMap = isReview ? store.reviewApproved : store.approved;
  const cultureExample = () => defaultCultureDraft(getCultureLesson(ctx.lesson.id));
  const approved = isCulture ? store.cultureApproved : approvedMap[text.id];
  const localDraft = isCulture ? store.cultureDraft : draftMap[text.id];
  const draft = localDraft || approved || (isCulture ? cultureExample() : isReview ? reviewDraft(text) : defaultTopic(ctx.lesson, text));
  const dirty = Boolean(localDraft) && !sameDraft(draft, approved);
  const editor = isCulture ? cultureEditor(draft, { approved, dirty }) : isReview
    ? reviewEditor(text, draft, dirty ? '草稿 · 待确认' : approved ? '已确认' : '待确认', ctx.lesson.questions.indexOf(text))
    : topicEditor(text, draft, approved, dirty);
  ctx.root.innerHTML = `${header({ title: '教研配置', back: 'courses', middle: esc(ctx.lesson.title), right: '<button type="button" class="btn primary" data-au-action="draft">AI 起草本课</button>' })}
    <section class="au-workspace" aria-label="教研配置" data-au-lesson="${esc(ctx.lesson.id)}">
      ${materialBar(ctx.lesson)}
      <div class="au-work-grid">${authorNav(ctx, selection)}${editor}</div>
    </section>
    <dialog class="au-dialog"><div class="au-dialog-head"><h2></h2><form method="dialog"><button type="submit" class="btn">关闭</button></form></div><div data-au-dialog-content></div></dialog>`;
  const form = ctx.root.querySelector('.au-editor');
  const main = ctx.root.querySelector('.au-workspace');
  const getDraft = () => isCulture ? readCulture(form, draft) : isReview ? readReview(form, draft) : readTopic(form, draft);
  const setDraft = (edited) => {
    if (isCulture) store.cultureDraft = edited;
    else draftMap[text.id] = edited;
  };
  const preserveDraft = () => {
    const edited = getDraft();
    if (!sameDraft(edited, isCulture ? store.cultureDraft || draft : draftMap[text.id] || draft)) {
      setDraft(edited);
      const status = form.querySelector('[data-au-status]');
      status.textContent = sameDraft(edited, approved) ? '已确认' : '草稿 · 待确认';
      const visual = form.querySelector('[data-au-board]');
      if (visual) visual.innerHTML = board(edited);
      ctx.saveAuthor();
    }
    return edited;
  };
  const suggestedSteps = () => {
    const config = { ...getDraft(), boardSteps: undefined };
    return isReview ? createReviewSteps(ctx.lesson, text, null, config)
      : createTopicSteps(ctx.lesson, text, config);
  };
  if (isCulture) bindCulture(form, { getDefaults: cultureExample, onChange: preserveDraft });
  else bindAuthorBoard(form, { getDefaults: suggestedSteps, onChange: preserveDraft });

  form.addEventListener('change', (event) => {
    if (!isReview && !isCulture && event.target.name === 'quiz-enabled') {
      form.querySelector('.au-quiz-fields').disabled = !event.target.checked;
    }
    preserveDraft();
  });
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const edited = getDraft();
    if (isCulture) store.cultureApproved = structuredClone(edited);
    else approvedMap[text.id] = structuredClone(edited);
    setDraft(structuredClone(edited));
    ctx.saveAuthor();
    ctx.render();
  });

  main.addEventListener('click', (event) => {
    const target = event.target.closest('[data-au-select], [data-au-action], [data-au-material]');
    if (!target) return;
    if (target.dataset.auSelect) {
      preserveDraft();
      const [type, id] = target.dataset.auSelect.split(':');
      store.selection = { type, id };
      ctx.saveAuthor();
      if (ctx.parameter === 'culture' && type !== 'culture') ctx.go('author');
      else ctx.render();
    } else if (target.dataset.auMaterial) {
      authorDialog(ctx, target.textContent, materialBody(ctx.lesson, target.dataset.auMaterial));
    } else if (target.dataset.auAction === 'preview') {
      if (!form.reportValidity()) return;
      const edited = preserveDraft();
      if (isCulture) {
        if (!edited.steps.length) {
          form.querySelector('[data-aux-action="add"]').click();
          return;
        }
        previewAuthorSteps(ctx, { title: edited.title, subtitle: edited.eyebrow, steps: createCultureSteps(edited), art: { ...edited.image, fit: 'contain' } });
        return;
      }
      previewAuthorSteps(ctx, isReview ? {
        title: text.prompt, steps: createReviewSteps(ctx.lesson, text, null, edited), art: { src: imageFor(text) },
      } : {
        mode: 'map', title: text.title, steps: createTopicSteps(ctx.lesson, text, edited), art: { src: teachingImage(edited.image) },
      });
    }
  });
  ctx.root.querySelector('[data-au-action="draft"]').addEventListener('click', () => {
    preserveDraft();
    void draftLesson(ctx, store);
  });
}
