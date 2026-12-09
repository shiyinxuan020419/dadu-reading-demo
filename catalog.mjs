import { lessons } from './curriculum.mjs';

const numbers = ['一', '二', '三', '四', '五', '六'];
const videoItem = { id: 'video', name: '看视频', route: 'watch', icon: 'video' };
const examItem = { id: 'exam', name: '应试模拟', route: 'practice', icon: 'pen' };
const classItem = { id: 'ai', name: 'AI 精讲', route: 'class', icon: 'spark' };

const option = (id, text) => ({ id, text });
const point = (id, label, pattern) => ({ id, label, patterns: [pattern] });
function choice(id, prompt, options, correctOption, explanation, topicId = 'details', figure) {
  const model = options.find(({ id }) => id === correctOption).text;
  return { id, prompt, topicId, options, correctOption, explanation, model, hint: '回原文看看事情发生的先后。', evidence: ['p1', 'p2'],
    ...(figure ? { figure } : {}),
    points: [point(id, model, new RegExp(model))] };
}

const letter = {
  id: 'window-letter',
  version: 1,
  title: '窗台上的信',
  subtitle: '读懂一张纸条是怎么被送回来的。',
  paragraphs: [
    { id: 'p1', text: '风从窗缝钻进来，把小禾写给同桌的纸条吹出了窗。她往楼下看，花坛里空空的，只看见一棵刚发芽的小树。' },
    { id: 'p2', text: '放学时，纸条又出现在窗台上，旁边还压着一颗石子。值日的小雨说，他在小树的枝杈里找到了纸条。小禾把石子挪开，看见纸条上多了一行字：“风很大，我替你把信压住啦。”' },
  ],
  nodes: [],
  topics: [{ id: 'details', title: '按顺序找信息' }, { id: 'cause', title: '读出人物做法的原因' }],
  questions: [
    choice('l1', '什么把纸条吹出了窗？', [option('a', '风'), option('b', '雨'), option('c', '小雨')], 'a', '第一段写「风从窗缝钻进来」，说明纸条是被风吹走的。'),
    choice('l2', '小雨是在什么地方找到纸条的？', [option('a', '窗台上'), option('b', '小树的枝杈里'), option('c', '教室里')], 'b', '从第二段小雨的话，可以找到纸条被发现的位置。'),
    choice('l3', '哪件事发生在放学时？', [option('a', '小禾刚写好纸条'), option('b', '风把纸条吹出窗'), option('c', '小禾发现纸条回到了窗台')], 'c', '第二段开头用「放学时」交代了小禾再次看到纸条的时间。'),
    choice('l4', '小雨为什么在纸条上压一颗石子？', [option('a', '想送石子给同桌'), option('b', '免得纸条再被风吹走'), option('c', '让纸条更容易掉下楼')], 'b', '纸条上的话交代风很大，所以小雨用石子压住它。', 'cause',
      { src: 'media/question-window-letter.webp', alt: '窗台上的纸条，上面压着一颗石子' }),
    { id: 'l5', prompt: '小雨是怎么把纸条送回来的？请用自己的话说一说。', topicId: 'details', evidence: ['p2'],
      points: [point('found', '在树枝上找到纸条', /树.{0,8}(找|纸)|找.{0,12}树/), point('placed', '放回窗台并用石子压住', /窗台.{0,12}石|石.{0,12}压|压.{0,8}纸条/)],
      explanation: '先交代他在小树上找到纸条，再说他把纸条放回窗台，用石子压好。',
      hint: '先说在哪儿找到，再说怎么让纸条留在窗台上。', model: '小雨在小树的枝杈里找到纸条，把它放回窗台，再用石子压住。' },
  ],
};

export function packageFor(grade) {
  const assigned = lessons.find(({ grades }) => grades.includes(grade)) ?? lessons[1];
  return {
    id: 'grade-' + grade,
    name: numbers[grade - 1] + '年级上册',
    courses: [
      {
        id: assigned.id, lesson: assigned, title: assigned.title, image: './media/paper-boat.webp',
        items: [videoItem, examItem, classItem],
      },
      {
        id: letter.id, lesson: { ...letter, grades: [grade] }, title: letter.title,
        items: [examItem],
      },
    ],
  };
}
