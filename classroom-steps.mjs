const evidenceArt = 'media/classroom-water-evidence.webp';

// Short excerpts keep the board readable. They are checked against the current text
// so edits to the article cannot turn a teaching phrase into a false quotation.
const storyFocus = {
  'paper-boat-12': [
    ['放在哪里', '花园边的小水沟'],
    ['先想怎么', '用树枝推它吧'],
    ['为什么停', '一堆树叶堵住了水沟'],
    ['哪里', '后面的水很浅'],
    ['做了什么', '拨开树叶', '托着纸船漂过了弯'],
    ['最先发生', '林溪把一只黄色的纸船放进花园边的小水沟'],
  ],
  'paper-boat-34': [
    ['从哪里', '花园边的小水沟'],
    ['哪组细节', '落叶前的水越积越高', '落叶后却只剩一层浅水'],
    ['眼前的什么问题', '纸船忽然停住了', '推一把，它就过去了'],
    ['先后关系', '轻轻拨开落叶', '积着的水顺着水沟流下去', '托着纸船拐过了弯'],
    ['分别', '落叶前的水越积越高', '落叶后却只剩一层浅水'],
    ['为什么', '落叶挤在弯道里', '轻轻拨开落叶', '托着纸船拐过了弯'],
  ],
  'paper-boat-56': [
    ['有什么作用', '船头来回摆着', '怎么也过不去'],
    ['原文线索', '落叶前的水越积越高', '下游却浅得露出了几粒石子'],
    ['着眼点', '推一把不就过去了', '枝尖挑开落叶'],
    ['具体指什么', '积水顺着露出的沟槽往下淌', '纸船随着水流绕过了弯道'],
    ['两处水位细节', '落叶前的水越积越高', '下游却浅得露出了几粒石子'],
    ['具体行动', '她沿着水沟又看了一眼', '枝尖挑开落叶'],
  ],
};

function describeGap(result) {
  if (!result?.matched?.length || !result.missing?.length) return '';
  return `你已经说到了${result.matched.map(({ label }) => label).join('、')}，我们接着补上剩下的线索。`;
}

function evidenceSteps(lesson, question) {
  const [focus, ...phrases] = storyFocus[lesson.id]?.[lesson.questions.indexOf(question)] || [];
  const paragraphs = lesson.paragraphs.filter(({ id }) => question.evidence?.includes(id));
  const contrast = phrases.some((text) => text.includes('越积越高')) && phrases.some((text) => /浅水|石子/u.test(text));
  const points = phrases.flatMap((quote, index) => {
    const paragraph = paragraphs.find(({ text }) => text.includes(quote));
    if (!paragraph) return [];
    const position = lesson.paragraphs.indexOf(paragraph) + 1;
    return [{
      title: contrast ? (index === 0 ? '看落叶前' : '看落叶后') : phrases.length > 1 ? `证据 ${index + 1}` : '找原文证据',
      body: `第 ${position} 段`,
      quote,
      highlight: quote,
      narration: contrast
        ? (index === 0 ? `我们先看落叶前面。第 ${position} 段说，${quote}。` : `再把目光移到落叶后面。${quote}。`)
        : `在第 ${position} 段找这句话。${quote}。`,
      ...(contrast ? {
        image: evidenceArt,
        imageAlt: '落叶挡住水流，前面积水、后面水浅的示意图',
        cue: index === 0 ? { x: 27, y: 39, label: '落叶前' } : { x: 79, y: 46, label: '落叶后' },
      } : {}),
    }];
  });
  return { focus, points };
}

export function createReviewSteps(lesson, question, result, config, turn, { replay = false } = {}) {
  const needsHelp = result && result.score < result.max && !replay;
  const resolved = ['passed', 'model'].includes(turn?.outcome);
  if (!needsHelp && config.boardSteps?.length) return config.boardSteps;
  const { focus, points } = evidenceSteps(lesson, question);
  const reading = {
    title: '读清题意',
    body: question.prompt,
    highlight: focus,
    narration: `先看看这道题。${question.prompt}${focus ? `留意「${focus}」这几个字。` : ''}`,
  };
  if (needsHelp && !resolved) {
    // Only show where to look until the child has responded or asked for a model.
    const locations = [...new Set(points.map(({ body }) => body))].join('、');
    const clue = locations ? [{
      title: '回到原文',
      body: `到${locations}找线索`,
      highlight: locations,
      narration: `${describeGap(result)}我们一起回到课文的${locations}看看。`,
    }] : [];
    const prompt = turn?.feedback || config.hint;
    return [reading, ...clue, { title: '轮到你说', body: prompt, narration: prompt }];
  }
  const response = needsHelp ? turn?.feedback : config.explanation;
  const summary = config.model || config.explanation;
  const spokenSummary = response && response !== summary
    ? `${response.replace(/[。！？]+$/u, '')}。完整说一遍：${summary}`
    : summary;
  return [reading, ...points, {
    title: turn?.outcome === 'model' ? '老师示范' : '把答案说完整',
    body: summary,
    highlight: (question.points || []).map(({ label }) => label).filter((label) => summary.includes(label)),
    narration: spokenSummary,
  }];
}

export function createTopicSteps(lesson, topic, config) {
  if (config.boardSteps?.length) return config.boardSteps;
  const questions = lesson.questions.flatMap((question, index) => question.topicId === topic.id ? [`第 ${index + 1} 题`] : []);
  const method = {
    title: '读题定方向',
    body: config.method,
    narration: `${questions.length ? `刚才的${questions.join('、')}，都用到了这个办法。` : ''}${config.method}`,
  };
  const art = config.annotations || [];
  const isContrast = art.length >= 2 && art[0].label === '落叶前';
  const proof = art.map(({ label, text }, index) => ({
    title: label,
    body: text,
    highlight: text,
    narration: isContrast
      ? (index === 0 ? `先看落叶前面：${text}。` : `再看落叶后面：${text}。想想，这两处放在一起说明了什么？`)
      : `接着看「${label}」：${text}。`,
    ...(isContrast ? { cue: index === 0 ? { x: 27, y: 39, label } : { x: 79, y: 46, label } } : {}),
  }));
  return [method, ...proof, {
    title: '组织答案',
    body: config.conclusion,
    highlight: config.conclusion,
    narration: `把刚才的线索合起来：${config.conclusion}。${topic.example || ''}`,
  }];
}

export function createCultureSteps(culture) {
  return culture.steps.map(({ title, text, speech, highlight, image, focus }) => ({
    title,
    body: text,
    highlight,
    narration: speech || text,
    image: image?.src,
    imageAlt: image?.alt,
    cue: focus && { ...focus, label: title },
  }));
}
