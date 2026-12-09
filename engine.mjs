const phases = [
  'video', 'narration', 'replay', 'reading-complete', 'practice',
  'report', 'review', 'topics', 'extension', 'complete',
];

export function newSession(lesson, day) {
  return {
    lessonId: lesson.id,
    version: lesson.version,
    day,
    phase: 'video',
    videoTime: 0,
    paragraphIndex: 0,
    nodeIndex: 0,
    clipTime: null,
    clipReady: false,
    interaction: null,
    questionIndex: 0,
    answers: {},
    report: null,
    reviewIndex: 0,
    topicIndex: 0,
  };
}

export function gradeAnswer(item, value) {
  const answer = typeof value === 'string' ? value : '';
  const normalized = answer.normalize('NFKC').replace(/\s+/gu, '');
  const points = item.points?.length
    ? item.points
    : [{ id: 'answer', label: '答对本题', patterns: [] }];
  const matched = [];
  const missing = [];

  for (const { id, label, patterns } of points) {
    const hits = item.options
      ? answer === item.correctOption
      : Boolean(normalized) && patterns.some((pattern) => normalized.search(pattern) !== -1);
    (hits ? matched : missing).push({ id, label });
  }

  return { answer, score: matched.length, max: points.length, matched, missing };
}

function validPosition(index, entries) {
  return Number.isInteger(index) && index >= 0 && index < entries.length;
}

function validAnswer(question, answer) {
  return typeof answer === 'string'
    && answer.trim().length > 0
    && (!question.options || question.options.some(({ id }) => id === answer));
}

function reportFrom(lesson, answers, day, submittedAt) {
  if (!lesson.questions.every((question) => validAnswer(question, answers[question.id]))) {
    return null;
  }

  const missingByTopic = new Map();
  const results = lesson.questions.map((question) => {
    const grade = gradeAnswer(question, answers[question.id]);
    const { id, topicId } = question;
    missingByTopic.set(topicId, (missingByTopic.get(topicId) ?? 0) + grade.missing.length);
    const matched = Object.freeze(grade.matched.map(Object.freeze));
    const missing = Object.freeze(grade.missing.map(Object.freeze));
    return Object.freeze({ id, topicId, ...grade, matched, missing });
  });

  const score = results.reduce((total, result) => total + result.score, 0);
  const max = results.reduce((total, result) => total + result.max, 0);
  const focus = lesson.topics
    .map(({ id, title }) => Object.freeze({ id, title, missingCount: missingByTopic.get(id) ?? 0 }))
    .filter(({ missingCount }) => score === max || missingCount > 0)
    .sort((left, right) => right.missingCount - left.missingCount);

  return Object.freeze({
    id: `${lesson.id}:${lesson.version}:${day}`,
    submittedAt,
    results: Object.freeze(results),
    score,
    max,
    focus: Object.freeze(focus),
  });
}

function openReplayNode(session, lesson, nodeIndex) {
  const node = lesson.nodes[nodeIndex];

  if (!node) {
    return { ...session, phase: 'reading-complete', interaction: null };
  }

  return {
    ...session,
    phase: 'replay',
    nodeIndex,
    clipTime: node.start,
    clipReady: false,
    interaction: null,
  };
}

function interactionItem(session, lesson) {
  switch (session.phase) {
    case 'replay':
      return session.clipReady ? lesson.nodes[session.nodeIndex] : null;
    case 'review':
      return lesson.questions[session.reviewIndex];
    case 'topics':
      return lesson.topics[session.topicIndex];
    case 'extension':
      return lesson.extension;
    default:
      return null;
  }
}

function completedInteraction(interaction) {
  return interaction?.status === 'passed' || interaction?.status === 'model';
}

function interactionResponse(session, lesson, action) {
  const item = interactionItem(session, lesson);
  if (!item || completedInteraction(session.interaction)) return session;

  const response = typeof action.value === 'string' ? action.value.trim() : '';
  const value = action.type === 'RESPOND' ? response : session.interaction?.value ?? '';
  if (action.type === 'RESPOND' && !value) return session;

  // Choice questions are assessed as an explanation during review.
  const { score, max } = gradeAnswer({ points: item.points }, value);
  let status;
  let feedback;

  if (action.type === 'RESPOND' && score === max) {
    status = 'passed';
    feedback = '你把这个问题的要点说清楚了。';
  } else if (session.interaction?.status === 'hint') {
    status = 'model';
    feedback = item.model;
  } else {
    status = 'hint';
    feedback = item.hint;
  }

  const generatedFeedback = typeof action.feedback === 'string' ? action.feedback.trim() : '';
  return { ...session, interaction: { status, value, feedback: generatedFeedback || feedback } };
}

function nextInteraction(session, lesson) {
  const target = interactionItem(session, lesson);
  if (!target) return session;

  const currentResult = session.phase === 'review' ? session.report.results[session.reviewIndex] : null;
  const straightThrough = currentResult && currentResult.score === currentResult.max && !session.interaction;
  if (!straightThrough && !completedInteraction(session.interaction)) return session;

  const next = { ...session, interaction: null };

  switch (session.phase) {
    case 'replay':
      return openReplayNode(next, lesson, next.nodeIndex + 1);
    case 'review':
      if (next.reviewIndex + 1 < lesson.questions.length) {
        return { ...next, reviewIndex: next.reviewIndex + 1 };
      }
      if (lesson.topics.length) return { ...next, phase: 'topics' };
      return { ...next, phase: lesson.extension ? 'extension' : 'complete' };
    case 'topics':
      if (next.topicIndex + 1 < lesson.topics.length) {
        return { ...next, topicIndex: next.topicIndex + 1 };
      }
      return { ...next, phase: lesson.extension ? 'extension' : 'complete' };
    case 'extension':
      return { ...next, phase: 'complete' };
    default:
      return session;
  }
}

export function transition(session, lesson, action) {
  switch (action.type) {
    case 'VIDEO_POSITION':
      if (session.phase === 'video' && Number.isFinite(action.time)) {
        return { ...session, videoTime: Math.max(0, action.time) };
      }
      break;
    case 'VIDEO_ENDED':
      if (session.phase === 'video') return { ...session, phase: 'narration' };
      break;
    case 'NARRATION_NEXT':
      if (session.phase !== 'narration') break;
      if (session.paragraphIndex + 1 === lesson.paragraphs.length) {
        return openReplayNode(session, lesson, 0);
      }
      return { ...session, paragraphIndex: session.paragraphIndex + 1 };
    case 'NARRATION_GO':
      if (session.phase === 'narration' && validPosition(action.index, lesson.paragraphs)
        && action.index < session.paragraphIndex) {
        return { ...session, paragraphIndex: action.index };
      }
      break;
    case 'CLIP_POSITION': {
      if (session.phase !== 'replay' || session.clipReady || !Number.isFinite(action.time)) break;
      const { start, end } = lesson.nodes[session.nodeIndex];
      return { ...session, clipTime: Math.min(end, Math.max(start, action.time)) };
    }
    case 'CLIP_ENDED':
      if (session.phase === 'replay' && !session.clipReady) {
        return { ...session, clipReady: true, clipTime: lesson.nodes[session.nodeIndex].end };
      }
      break;
    case 'START_PRACTICE':
      if (session.phase === 'reading-complete') return { ...session, phase: 'practice' };
      break;
    case 'ANSWER': {
      if (session.phase !== 'practice' || typeof action.value !== 'string') break;
      const question = lesson.questions[session.questionIndex];
      if (question.options && !question.options.some(({ id }) => id === action.value)) break;
      return { ...session, answers: { ...session.answers, [question.id]: action.value } };
    }
    case 'QUESTION_GO':
      if (session.phase === 'practice' && validPosition(action.index, lesson.questions)) {
        return { ...session, questionIndex: action.index };
      }
      break;
    case 'SUBMIT': {
      if (session.phase !== 'practice') break;
      const submittedAt = typeof action.submittedAt === 'string' && Number.isFinite(Date.parse(action.submittedAt))
        ? action.submittedAt
        : new Date().toISOString();
      const report = reportFrom(lesson, session.answers, session.day, submittedAt);
      if (report) return { ...session, phase: 'report', report };
      break;
    }
    case 'START_REVIEW':
      if (session.phase === 'report' && session.report) return { ...session, phase: 'review' };
      break;
    case 'RESPOND':
    case 'NEED_HINT':
      return interactionResponse(session, lesson, action);
    case 'CONTINUE':
      return nextInteraction(session, lesson);
  }
  return session;
}

function savedPosition(index, entries) {
  return validPosition(index, entries) ? index : 0;
}

function savedInteraction(interaction) {
  if (interaction && ['hint', 'model', 'passed'].includes(interaction.status)
    && typeof interaction.value === 'string' && typeof interaction.feedback === 'string') {
    const { status, value, feedback } = interaction;
    return { status, value, feedback };
  }
  return null;
}

export function restoreSession(saved, lesson, day) {
  const empty = newSession(lesson, day);
  if (!saved || saved.lessonId !== lesson.id || saved.version !== lesson.version
    || !phases.includes(saved.phase) || !/^\d{4}-\d\d-\d\d$/.test(saved.day)
    || (saved.phase === 'complete' && saved.day !== day)) {
    return empty;
  }

  const state = {
    ...empty,
    day: saved.day,
    phase: saved.phase,
    videoTime: Number.isFinite(saved.videoTime) ? Math.max(0, saved.videoTime) : 0,
    paragraphIndex: savedPosition(saved.paragraphIndex, lesson.paragraphs),
    nodeIndex: savedPosition(saved.nodeIndex, lesson.nodes),
    reviewIndex: savedPosition(saved.reviewIndex, lesson.questions),
    topicIndex: savedPosition(saved.topicIndex, lesson.topics),
    questionIndex: savedPosition(saved.questionIndex, lesson.questions),
  };

  if (state.phase === 'replay') {
    const node = lesson.nodes[state.nodeIndex];
    if (!node) return empty;
    state.clipReady = saved.clipReady === true;
    state.clipTime = state.clipReady
      ? node.end
      : Math.min(node.end, Math.max(node.start, Number.isFinite(saved.clipTime) ? saved.clipTime : node.start));
  }

  if (phases.indexOf(state.phase) >= phases.indexOf('practice')) {
    state.answers = Object.fromEntries(lesson.questions.flatMap((question) => {
      const answer = saved.answers?.[question.id];
      return validAnswer(question, answer) ? [[question.id, answer]] : [];
    }));
  }

  if (phases.indexOf(state.phase) >= phases.indexOf('report')) {
    const submittedAt = saved.report?.submittedAt;
    const id = `${lesson.id}:${lesson.version}:${state.day}`;
    if (saved.report?.id === id && typeof submittedAt === 'string' && Number.isFinite(Date.parse(submittedAt))) {
      state.report = reportFrom(lesson, state.answers, state.day, submittedAt);
    }
    if (!state.report) return { ...state, phase: 'practice', reviewIndex: 0, topicIndex: 0 };
    if (state.phase === 'extension' && !lesson.extension) state.phase = 'complete';
    if (state.phase === 'topics' && !lesson.topics.length) state.phase = lesson.extension ? 'extension' : 'complete';
  }

  state.interaction = interactionItem(state, lesson) ? savedInteraction(saved.interaction) : null;
  return state;
}

export function teacherProgress(session, lesson) {
  const { phase, report } = session;
  const focusTopic = report?.focus.find(({ missingCount }) => missingCount > 0);
  const focus = focusTopic ? `优先巩固「${focusTopic.title}」` : '';

  switch (phase) {
    case 'video':
      return { stage: '看视频', detail: session.videoTime > 0 ? '正在看情景动画' : '待开始情景动画', focus };
    case 'narration':
      return { stage: '看视频', detail: `原文带读到第 ${session.paragraphIndex + 1} 段，共 ${lesson.paragraphs.length} 段`, focus };
    case 'replay':
      return { stage: '看视频', detail: `正在回看「${lesson.nodes[session.nodeIndex].label}」`, focus };
    case 'reading-complete':
      return { stage: '乐读已完成', detail: '已完成动画、带读和回看问答，练习待开始', focus };
    case 'practice': {
      const answered = lesson.questions.filter((question) => validAnswer(question, session.answers[question.id]));
      return { stage: '做练习', detail: `已作答 ${answered.length} / ${lesson.questions.length} 题，待交卷`, focus };
    }
    case 'report':
      return { stage: '练习已交卷', detail: '已生成练习报告，AI 精讲待开始', focus };
    case 'review':
      return { stage: 'AI 精讲', detail: `正在讲解第 ${session.reviewIndex + 1} 题，共 ${lesson.questions.length} 题`, focus };
    case 'topics':
      return { stage: 'AI 精讲', detail: `正在学习考点「${lesson.topics[session.topicIndex].title}」`, focus };
    case 'extension':
      return { stage: 'AI 精讲', detail: `正在学习「${lesson.extension.title}」`, focus };
    case 'complete':
      return { stage: '本篇已学完', detail: '已完成乐读、练习和 AI 精讲', focus };
    default:
      return { stage: '今日阅读', detail: '待开始', focus };
  }
}
