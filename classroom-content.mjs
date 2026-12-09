const xuanPaperImage = {
  src: 'media/classroom-culture-xuan-paper.webp',
  alt: '左边是树皮和稻草，中间两位工匠抬起沥水的竹帘，右边叠着做好的宣纸。',
};

const xuanPaperSource = {
  label: '中国非物质文化遗产网 · 宣纸制作技艺',
  url: 'https://www.ihchina.cn/news_1_details/22217.html',
};

const xuanPaperSteps = [
  {
    title: '纸的原料',
    text: '传统宣纸以青檀树皮和稻草为主要原料。',
    highlight: '青檀树皮和稻草',
    speech: '林溪用一张纸折出了小船。一张纸又是怎么来的呢？我们到安徽泾县，看看传统宣纸是怎么做的。先看图的左下角。那些弯弯的是青檀树的树皮，旁边一捆是稻草。这些材料经过处理，里面的纤维可以用来做纸。',
    focus: { x: 22, y: 84 },
  },
  {
    title: '捞起一张纸',
    text: '竹帘让水漏下，纤维留在帘上，形成湿纸。',
    highlight: '纤维留在帘上',
    speech: '看中间那张竹帘。工匠把处理过的原料做成纸浆，用竹帘从浆水里捞出薄薄的一层。水从帘缝漏下去，纤维留在帘上，成了一张湿纸。这个动作叫捞纸。湿纸还要经过压水和干燥等工序。',
    focus: { x: 51, y: 47 },
  },
  {
    title: '纸的用处',
    text: '宣纸常用来写毛笔字和画水墨画。',
    highlight: '写毛笔字和画水墨画',
    speech: '看右下角，做好的宣纸已经叠起来了，旁边放着毛笔。林溪那张纸可以折船，而这种传统的宣纸，会吸收笔里的墨，常用来写毛笔字和画水墨画。你在哪里见过毛笔字呢？',
    focus: { x: 78, y: 79 },
  },
];

const workshopQuiz = {
  prompt: '从浆水里抬起竹帘后，什么留在帘上形成了湿纸？',
  choices: ['大块的树皮', '细细的纤维', '流走的水'],
  correctIndex: 1,
  feedback: '你看懂了捞纸的关键。水漏下去，留在帘上的纤维形成了一张湿纸。',
  correction: '再看看竹帘上的薄薄一层。水从帘缝漏下去，纤维留在帘上，形成湿纸。',
};

const elementarySteps = [
  '林溪能用纸折小船。那纸是怎么来的呢？看左下角，树皮旁边有一捆稻草。做宣纸时，工匠会用到这两样东西。',
  '看看中间。工匠用竹帘捞起纸浆。水滴下去了，细细的纤维留在上面，变成一张湿纸。把它弄干，就是我们能拿在手里的纸啦。',
  '看右下角，那一叠是做好的宣纸，旁边放着毛笔。宣纸常用来写毛笔字，也能画水墨画。',
];

const byLesson = {
  'paper-boat-12': {
    steps: xuanPaperSteps.map((step, index) => ({ ...step, speech: elementarySteps[index] })),
    quiz: {
      prompt: '图右边的宣纸，常用来做什么？',
      choices: ['当作竹帘捞纸', '写毛笔字', '做装水的桶'],
      correctIndex: 1,
      feedback: '对啦，宣纸常用来写毛笔字，也可以画水墨画。',
      correction: '看看纸旁边的毛笔。做好的宣纸可以拿来写毛笔字。',
    },
  },
  'paper-boat-34': { steps: xuanPaperSteps, quiz: workshopQuiz },
  'paper-boat-56': {
    steps: xuanPaperSteps.map((step, index) => index === 2 ? {
      ...step,
      text: '宣纸善于吸墨，可以表现墨色的浓淡。',
      highlight: '墨色的浓淡',
      speech: '最后看到右边的宣纸和毛笔。宣纸能吸收墨水，墨落在纸上会慢慢洇开。画的人可以控制笔里的水和墨，在同一张纸上画出浓淡不同的墨色。你看，纸的特点，也会影响一幅画的样子。',
    } : step),
    quiz: {
      prompt: '宣纸适合表现墨色的浓淡，和它的哪个特点关系最直接？',
      choices: ['善于吸墨', '原料加工需要时间', '折痕可以把纸折出形状'],
      correctIndex: 0,
      feedback: '对。宣纸吸墨，水和墨在纸上散开的程度不同，就能形成浓淡的层次。',
      correction: '想想墨落在纸上会发生什么。宣纸善于吸墨，画家可以用不同的水墨比例表现浓淡。',
    },
  },
};

export function getCultureLesson(lessonId) {
  const content = byLesson[lessonId];
  if (!Object.hasOwn(byLesson, lessonId)) return null;
  return {
    title: '一张纸的来历',
    eyebrow: '安徽泾县 · 传统手工宣纸',
    image: xuanPaperImage,
    source: xuanPaperSource,
    ...content,
  };
}

export function classroomCulture(lessonId, author, materials = {}) {
  if (Object.hasOwn(materials, 'culture')) return materials.culture;
  const culture = author?.cultureApproved || getCultureLesson(lessonId);
  return culture && culture.enabled !== false ? culture : null;
}
