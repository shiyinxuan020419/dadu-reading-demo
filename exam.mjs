import { transition } from './engine.mjs';
import { esc, header, icon } from './ui.mjs';
import { classroomCulture } from './classroom-content.mjs';

const control = (id, label, { primary = false, disabled = false } = {}) =>
  `<button type="button" class="btn${primary ? ' primary' : ''}" data-exam-action="${id}"${disabled ? ' disabled' : ''}>${label}</button>`;

function practiceState(ctx) {
  const practice = ctx.state.practice ??= { index: 0, answers: {}, report: null };
  practice.answers ??= {};
  if (!ctx.lesson.questions[practice.index]) practice.index = 0;
  return practice;
}

function answerFor(question, answer) {
  if (!answer?.trim()) return '待作答';
  const choice = question.options?.find(({ id }) => id === answer);
  return choice ? `${choice.id.toUpperCase()}. ${choice.text}` : answer;
}

function questionNumbers(lesson, practice, checking = false) {
  return lesson.questions.map((question, index) => {
    const answered = Boolean(practice.answers[question.id]?.trim());
    const current = !checking && index === practice.index;
    const description = `第 ${index + 1} 题，${answered ? '已作答' : '未作答'}`;
    return `<button type="button" class="exam-number${answered ? ' exam-number-answered' : ''}${current ? ' exam-number-current' : ''}${checking && !answered ? ' exam-number-blank' : ''}" data-exam-question="${index}" aria-label="${description}"${current ? ' aria-current="step"' : ''}>${index + 1}</button>`;
  }).join('');
}

function questionDialog(lesson, practice) {
  return `<dialog class="exam-dialog exam-question-dialog" id="exam-question-dialog" aria-labelledby="exam-answer-card-title">
    <div class="exam-dialog-head">
      <h2 id="exam-answer-card-title">答题卡</h2>
      <button type="button" class="exam-close" data-exam-action="close-dialog" aria-label="关闭答题卡">×</button>
    </div>
    <div class="exam-numbers">${questionNumbers(lesson, practice)}</div>
    <ul class="exam-legend">
      <li><span class="exam-number-answered"></span>已作答</li>
      <li><span></span>未作答</li>
      <li><span class="exam-number-current"></span>当前题</li>
    </ul>
  </dialog>`;
}

function articleDialog(lesson) {
  return `<dialog class="exam-dialog exam-material-dialog" id="exam-material-dialog" aria-labelledby="exam-material-title">
    <div class="exam-dialog-head">
      <h2 id="exam-material-title">${esc(lesson.title)}</h2>
      <button type="button" class="exam-close" data-exam-action="close-dialog" aria-label="关闭阅读材料">×</button>
    </div>
    <article class="exam-material">
      ${lesson.paragraphs.map((paragraph) => `<p>${esc(paragraph.text)}</p>`).join('')}
    </article>
  </dialog>`;
}

function figureDialog(figure) {
  if (!figure) return '';
  return `<dialog class="exam-dialog exam-figure-dialog" id="exam-figure-dialog" aria-labelledby="exam-figure-title">
    <div class="exam-dialog-head"><h2 id="exam-figure-title">题图</h2>
      <button type="button" class="exam-close" data-exam-action="close-dialog" aria-label="关闭题图">×</button>
    </div>
    <img src="${esc(figure.src)}" alt="${esc(figure.alt)}">
  </dialog>`;
}

function showPractice(ctx, lesson, practice) {
  const question = lesson.questions[practice.index];
  const figure = question.figure;
  const answer = practice.answers[question.id] ?? '';
  const last = practice.index === lesson.questions.length - 1;
  const check = practice.returnToCheck || last;
  const progress = `<strong class="exam-counter">第 ${practice.index + 1} 题 / 共 ${lesson.questions.length} 题</strong>`;
  const answerCard = `<button type="button" class="btn primary exam-card-button" data-exam-action="answer-card" aria-haspopup="dialog">${icon('grid', 18)}答题卡</button>`;
  const questionField = question.options
    ? `<fieldset class="exam-choices">
        <legend class="sr-only">选一个答案</legend>
        ${question.options.map((option) => `<label class="exam-option">
          <input type="radio" name="exam-choice" value="${esc(option.id)}"${option.id === answer ? ' checked' : ''}>
          <span class="exam-option-letter">${esc(option.id.toUpperCase())}</span>
          <span>${esc(option.text)}</span>
        </label>`).join('')}
      </fieldset>`
    : `<label class="sr-only" for="exam-answer">你的作答</label>
       <textarea id="exam-answer" class="exam-answer" rows="3" placeholder="请写下你的答案">${esc(answer)}</textarea>`;
  ctx.root.innerHTML = `<section class="exam-screen">
    ${header({ title: '应试模拟', back: 'courses', middle: progress, right: answerCard })}
    <main class="exam-main exam-question" aria-describedby="exam-page-hint">
      <div class="exam-prompt${figure ? ' exam-prompt-illustrated' : ''}">
        <div class="exam-prompt-copy">
          <button type="button" class="exam-material-button" data-exam-action="material" aria-haspopup="dialog">${icon('book', 18)}阅读材料</button>
          <h1 tabindex="-1">${esc(question.prompt)}</h1>
        </div>
        ${figure ? `<button class="exam-question-image" type="button" aria-label="放大题图" aria-haspopup="dialog" data-exam-action="figure">
          <img src="${esc(figure.src)}" alt="${esc(figure.alt)}"><span>${icon('eye', 19)}</span>
        </button>` : ''}
      </div>
      ${questionField}
    </main>
    <footer class="exam-footer">
      ${control('previous', `${icon('back', 16)}上一题`, { disabled: practice.index === 0 })}
      <span id="exam-page-hint" class="exam-page-hint">左右滑动翻题</span>
      ${control(check ? 'check' : 'next', `${check ? '检查作答' : '下一题'}${icon('arrow', 16)}`, { primary: true })}
    </footer>
    ${questionDialog(lesson, practice)}
    ${articleDialog(lesson)}
    ${figureDialog(figure)}
  </section>`;
}

function showCheck(ctx, lesson, practice) {
  const missing = lesson.questions.flatMap((question, index) => !practice.answers[question.id]?.trim() ? [index] : []);
  const summary = missing.length
    ? `<p class="exam-missing">${missing.length === 1 ? `第 ${missing[0] + 1} 题未作答` : `还有 ${missing.length} 题未作答`}</p>`
    : '<p class="exam-all-answered">全部题目已作答</p>';
  ctx.root.innerHTML = `<section class="exam-screen">
    ${header({ title: '应试模拟', back: 'practice', middle: '<strong class="exam-counter">检查作答</strong>' })}
    <main class="exam-main exam-check">
      <div class="exam-check-header">
        <h1>已答 ${lesson.questions.length - missing.length} / ${lesson.questions.length} 题</h1>
        <div>
          <div class="exam-numbers">${questionNumbers(lesson, practice, true)}</div>
          ${summary}
        </div>
      </div>
      <ol class="exam-check-list">
        ${lesson.questions.map((question, index) =>
          `<li${index === practice.index ? ' data-exam-last-question' : ''}>
             <strong>第 ${index + 1} 题</strong>
             <p>${esc(answerFor(question, practice.answers[question.id]))}</p>
             <button type="button" class="exam-edit" data-exam-question="${index}" aria-label="修改第 ${index + 1} 题">${practice.answers[question.id]?.trim() ? '修改' : '去作答'}</button>
           </li>`).join('')}
      </ol>
    </main>
    <footer class="exam-footer">
      ${missing.length
        ? `<button type="button" class="btn" data-exam-question="${missing[0]}">去补第 ${missing[0] + 1} 题</button>`
        : control('return', '返回作答')}
      ${control('submit', '提交试卷', { primary: true, disabled: missing.length > 0 })}
    </footer>
  </section>`;
}

function assessment(report, hasClass) {
  if (report.score === report.max) {
    return '你找到了文中的关键线索，也把理由说清楚了。下次读到新文章，可以试着用同样的读法找线索。';
  }
  if (report.score === 0) {
    return hasClass
      ? '我们可以从一条原文线索开始。精讲时，老师会带你找到能帮助作答的句子。'
      : '可以从一条原文线索开始。对照每道题的解析，试着找出能帮助作答的句子。';
  }
  const needsSecondClue = report.results.some((result) =>
    result.matched.some(({ id }) => id === 'water-before') &&
    result.missing.some(({ id }) => id === 'water-after'));
  if (needsSecondClue) return '你找到了文中的关键信息。比较前后变化时，可以把两处线索都说清。';
  const topic = report.focus[0]?.title;
  return topic
    ? `你已经找到了部分线索。接下来可以练习「${topic}」，把答案说得更清楚。`
    : '你已经找到了部分线索。回到原文看看，还可以补上哪条依据。';
}

function showReport(ctx, lesson, report) {
  const hasClass = ctx.course?.items.some((item) => item.route === 'class') ?? true;
  const complete = hasClass && Boolean(ctx.state.classroom?.complete);
  const culture = complete && classroomCulture(lesson.id, ctx.author, ctx.state.classroom.materials);
  const next = !hasClass
    ? control('courses', `返回课程目录${icon('arrow', 17)}`, { primary: true })
    : complete
      ? `<p class="exam-class-complete">${icon('check', 18)}已完成 AI 精讲</p>
        ${culture ? '<a class="btn secondary" href="#/class/culture">回看文化常识</a>' : ''}`
      : control('whole-class', `逐题 AI 精讲${icon('arrow', 17)}`, { primary: true });
  ctx.root.innerHTML = `<section class="exam-screen">
    ${header({ title: '练习报告', back: 'courses', middle: esc(lesson.title) })}
    <main class="exam-main exam-report">
      <aside class="exam-overview">
        <h1>整体评价</h1>
        <p class="exam-score">${report.score} / ${report.max} 分</p>
        <p class="exam-assessment">${esc(assessment(report, hasClass))}</p>
        ${next}
      </aside>
      <section class="exam-result-list" aria-label="逐题报告">
        ${report.results.map((result, index) => {
          const question = lesson.questions.find(({ id }) => id === result.id);
          if (!question) return '';
          return `<article class="exam-result">
            <div class="exam-result-heading">
              <h2><span>第 ${index + 1} 题</span><strong>${esc(question.prompt)}</strong></h2>
              ${complete ? `<button type="button" class="btn exam-rewatch" data-exam-review="${index + 1}" aria-label="回看第 ${index + 1} 题精讲">回看本题精讲 ${icon('play', 14)}</button>` : ''}
            </div>
            <dl class="exam-result-detail">
              <div><dt>${question.options ? '你的选择' : '你的作答'}</dt><dd>${esc(answerFor(question, result.answer))}</dd></div>
              <div><dt>解析</dt><dd>${esc(question.explanation)}</dd></div>
            </dl>
          </article>`;
        }).join('')}
      </section>
    </main>
  </section>`;
}

function showEmpty(ctx, route) {
  ctx.root.innerHTML = `<section class="exam-screen">
    ${header({ title: route === 'report' ? '练习报告' : '应试模拟', back: 'courses' })}
    <main class="exam-main exam-empty">
      <p>${route === 'report' ? '交卷以后就能查看报告。' : '这节课还没有练习题。'}</p>
      ${control(route === 'report' && ctx.lesson.questions.length ? 'return' : 'courses',
        route === 'report' && ctx.lesson.questions.length ? '先去作答' : '返回课程目录', { primary: true })}
    </main>
  </section>`;
}

function attachDialogDismissal(screen) {
  for (const dialog of screen.querySelectorAll('dialog')) {
    dialog.addEventListener('click', (event) => {
      if (event.target !== dialog) return;
      const box = dialog.getBoundingClientRect();
      if (event.clientX < box.left || event.clientX > box.right ||
          event.clientY < box.top || event.clientY > box.bottom) dialog.close();
    });
  }
}

function submit(ctx, lesson, practice) {
  if (practice.report) {
    ctx.go('report');
    return;
  }
  const day = new Date().toLocaleDateString('sv-SE', { timeZone: 'Asia/Shanghai' });
  const next = transition({ phase: 'practice', day, answers: practice.answers }, lesson, { type: 'SUBMIT' });
  if (next.report) {
    practice.report = next.report;
    practice.returnToCheck = false;
    ctx.save();
    ctx.go('report');
  }
}

export function renderExam(ctx) {
  const { lesson, route } = ctx;
  const practice = practiceState(ctx);
  const report = practice.report;
  if (report) showReport(ctx, lesson, report);
  else if (route === 'report' || !lesson.questions.length) showEmpty(ctx, route);
  else if (route === 'check') showCheck(ctx, lesson, practice);
  else showPractice(ctx, lesson, practice);

  const screen = ctx.root.querySelector('.exam-screen');
  attachDialogDismissal(screen);

  const moveQuestion = (index) => {
    if (!lesson.questions[index] || report) return;
    const turn = () => {
      if (!screen.isConnected) return;
      practice.index = index;
      if (route === 'check') practice.returnToCheck = true;
      ctx.save();
      if (route === 'practice') {
        screen.querySelector('dialog[open]')?.close();
        ctx.render();
        ctx.root.querySelector('.exam-question h1')?.focus({ preventScroll: true });
      } else ctx.go('practice');
    };
    const direction = Math.sign(index - practice.index);
    if (route === 'practice' && direction) ctx.turnPage(direction, turn);
    else turn();
  };
  const saveAnswer = (answer) => {
    if (report || route !== 'practice') return;
    const { id } = lesson.questions[practice.index];
    practice.answers = { ...practice.answers, [id]: answer };
    ctx.save();
    const liveCard = screen.querySelector('.exam-question-dialog .exam-numbers');
    if (liveCard) liveCard.innerHTML = questionNumbers(lesson, practice);
  };
  screen.addEventListener('change', (event) => {
    if (event.target.name === 'exam-choice') saveAnswer(event.target.value);
  });
  screen.addEventListener('input', (event) => {
    if (event.target.id === 'exam-answer') saveAnswer(event.target.value);
  });
  const openAnswerCard = () => {
    const trigger = screen.querySelector('.exam-card-button').getBoundingClientRect();
    const dialog = screen.querySelector('#exam-question-dialog');
    dialog.style.setProperty('--exam-card-top', `${trigger.bottom + 4}px`);
    dialog.style.setProperty('--exam-card-right', `${Math.max(12, window.innerWidth - trigger.right)}px`);
    dialog.showModal();
  };
  const actions = {
    'answer-card': openAnswerCard,
    material: () => screen.querySelector('#exam-material-dialog').showModal(),
    figure: () => screen.querySelector('#exam-figure-dialog')?.showModal(),
    'close-dialog': () => screen.querySelector('dialog[open]')?.close(),
    previous: () => moveQuestion(practice.index - 1),
    next: () => moveQuestion(practice.index + 1),
    check: () => {
      practice.returnToCheck = false;
      ctx.save();
      ctx.go('check');
    },
    return: () => {
      practice.returnToCheck = false;
      ctx.save();
      ctx.go('practice');
    },
    submit: () => submit(ctx, lesson, practice),
    'whole-class': () => ctx.go('class'),
    courses: () => ctx.go('courses'),
  };
  const questionPage = screen.querySelector('.exam-question');
  if (questionPage) {
    ctx.bindPages(questionPage, {
      previous: practice.index > 0 ? actions.previous : undefined,
      next: practice.index < lesson.questions.length - 1 ? actions.next : undefined,
    });
  }
  screen.addEventListener('click', (event) => {
    const control = event.target.closest('button');
    if (!control) return;
    const { examAction, examQuestion, examReview } = control.dataset;
    if (examQuestion !== undefined) moveQuestion(Number(examQuestion));
    else if (examReview && ctx.state.classroom?.complete) ctx.go(`class/${examReview}`);
    else if (examAction && !control.disabled) actions[examAction]?.();
  });
  const last = screen.querySelector('[data-exam-last-question]');
  if (route === 'check' && last && practice.index > 2) {
    const list = screen.querySelector('.exam-check-list');
    list.scrollTop = Math.max(0, last.offsetTop - list.firstElementChild.offsetTop - list.clientHeight / 2);
  }
}
