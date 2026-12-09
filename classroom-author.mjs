import { esc, icon } from './ui.mjs';

function input(label, key, value = '', { required = false, limit = 160 } = {}) {
  return `<label class="au-step-field"><span>${esc(label)}</span><input data-aux-value="${key}" maxlength="${limit}" value="${esc(value)}"${required ? ' required' : ''}></label>`;
}

function textarea(label, key, value = '', { required = false, limit = 400, placeholder = '' } = {}) {
  return `<label class="au-step-field"><span>${esc(label)}</span><textarea data-aux-value="${key}" rows="2" maxlength="${limit}" placeholder="${esc(placeholder)}"${required ? ' required' : ''}>${esc(value)}</textarea></label>`;
}

function valueOf(element, key) {
  return element.querySelector(`[data-aux-value="${key}"]`)?.value.trim() ?? '';
}

function stepMarkup(step, culture) {
  const content = culture ? step.text : step.body;
  const narration = culture ? step.speech : step.narration;
  const highlights = Array.isArray(step.highlight) ? step.highlight.join('\n') : step.highlight;
  return `<li class="au-step-card" data-aux-step="${esc(JSON.stringify(step))}">
    <div class="au-step-card-head">
      <strong data-aux-step-number></strong>
      <div class="au-step-order">
        <button type="button" data-aux-action="up" aria-label="上移这一步">↑</button>
        <button type="button" data-aux-action="down" aria-label="下移这一步">↓</button>
        <button type="button" data-aux-action="remove" aria-label="删除这一步">${icon('close', 16)}</button>
      </div>
    </div>
    ${input('步骤标题', 'title', step.title, { required: true, limit: 64 })}
    <div class="au-step-writing">
      ${textarea('板书内容', 'body', content, { required: true, limit: 240 })}
      ${textarea('老师怎么讲', 'narration', narration, { limit: 500, placeholder: '留空时朗读板书内容' })}
    </div>
    ${textarea('高亮词句（每行一处）', 'highlight', highlights, { limit: 140, placeholder: '填入板书里的原词或短句' })}
  </li>`;
}

function stepsFields(steps, culture) {
  return `<div class="au-step-controls">
      <button class="btn secondary" type="button" data-aux-action="draft">${icon('spark', 16)}${culture ? '填入示例' : '从本节内容起草'}</button>
      <button class="btn secondary" type="button" data-aux-action="add">添加一步</button>
      <output class="au-step-notice" aria-live="polite"></output>
    </div>
    <ol class="au-step-list" data-aux-list>${steps.map((step) => stepMarkup(step, culture)).join('')}</ol>`;
}

export function authorBoardFields(steps = []) {
  return `<details class="au-step-editor" data-aux-board>
    <summary>动态讲解 <small>${steps.length ? `${steps.length} 步` : '使用默认板书'}</small></summary>
    ${stepsFields(steps, false)}
  </details>`;
}

function readSteps(editor, culture) {
  return Array.from(editor.querySelectorAll('[data-aux-step]'), (row) => {
    const original = JSON.parse(row.dataset.auxStep);
    const phrases = valueOf(row, 'highlight').split('\n').map((line) => line.trim()).filter(Boolean);
    const previousPhrases = Array.isArray(original.highlight) ? original.highlight : [original.highlight].filter(Boolean);
    let highlight = original.highlight;
    if (phrases.join('\n') !== previousPhrases.join('\n')) {
      highlight = phrases.length > 1 ? phrases : phrases[0];
    }
    const narration = valueOf(row, 'narration');
    const result = { ...original, title: valueOf(row, 'title'), highlight };
    if (culture) return { ...result, text: valueOf(row, 'body'), speech: narration };
    return { ...result, body: valueOf(row, 'body'), narration: narration || undefined };
  });
}

export function readAuthorBoard(form, fallback) {
  const editor = form.querySelector('[data-aux-board]');
  if (!editor) return Array.isArray(fallback) ? fallback : fallback?.boardSteps;
  const steps = readSteps(editor, false);
  return steps.length ? steps : undefined;
}

function updateStepOrder(editor) {
  const rows = [...editor.querySelectorAll('[data-aux-step]')];
  rows.forEach((row, index) => {
    row.querySelector('[data-aux-step-number]').textContent = `第 ${index + 1} 步`;
    row.querySelector('[data-aux-action="up"]').disabled = index === 0;
    row.querySelector('[data-aux-action="down"]').disabled = index === rows.length - 1;
  });
  const summary = editor.querySelector('summary small');
  if (summary) summary.textContent = rows.length ? `${rows.length} 步` : '使用默认板书';
}

function bindSteps(editor, { getDefaults, onChange, culture }) {
  const list = editor.querySelector('[data-aux-list]');
  const notice = editor.querySelector('.au-step-notice');
  updateStepOrder(editor);
  editor.addEventListener('click', (event) => {
    const button = event.target.closest('[data-aux-action]');
    if (!button || !editor.contains(button)) return;
    const row = button.closest('[data-aux-step]');
    const action = button.dataset.auxAction;
    let focus;
    if (action === 'draft') {
      const defaults = getDefaults?.();
      const steps = Array.isArray(defaults) ? defaults : defaults?.steps || defaults?.boardSteps || [];
      if (!steps.length) {
        notice.textContent = '可以手动添加讲解步骤。';
        return;
      }
      if (list.children.length) {
        notice.textContent = '已保留现有步骤。';
        return;
      }
      list.innerHTML = steps.map((step) => stepMarkup(step, culture)).join('');
      notice.textContent = `已填入 ${steps.length} 步，可逐步调整。`;
    } else if (action === 'add') {
      list.insertAdjacentHTML('beforeend', stepMarkup({}, culture));
      focus = list.lastElementChild.querySelector('input');
      notice.textContent = '';
    } else if (row && action === 'remove') {
      focus = (row.nextElementSibling || row.previousElementSibling)?.querySelector('[data-aux-action="remove"]') || editor.querySelector('[data-aux-action="add"]');
      row.remove();
      notice.textContent = '已移除这一步。';
    } else if (row && action === 'up' && row.previousElementSibling) {
      list.insertBefore(row, row.previousElementSibling);
      focus = row.querySelector('input');
    } else if (row && action === 'down' && row.nextElementSibling) {
      list.insertBefore(row.nextElementSibling, row);
      focus = row.querySelector('input');
    } else {
      return;
    }
    updateStepOrder(editor);
    focus?.focus();
    onChange?.();
  });
}

export function bindAuthorBoard(form, { getDefaults, onChange } = {}) {
  const editor = form.querySelector('[data-aux-board]');
  if (!editor) return;
  bindSteps(editor, { getDefaults, onChange, culture: false });
  editor.addEventListener('invalid', () => { editor.open = true; }, true);
}

const blankQuiz = () => ({ prompt: '', choices: ['', ''], correctIndex: 0, feedback: '', correction: '' });

export function defaultCultureDraft(sample) {
  return {
    enabled: Boolean(sample?.steps?.length),
    title: '',
    eyebrow: '文化常识',
    steps: [],
    ...structuredClone(sample ?? {}),
  };
}

export function authorCultureNav(_ctx, { type } = {}) {
  return `<button type="button" class="au-nav-head" data-au-select="culture:extension"${type === 'culture' ? ' aria-current="page"' : ''}><span>3</span>文化常识<small>选配</small></button>`;
}

function cultureQuiz(quiz, retainedQuiz) {
  const item = quiz ?? retainedQuiz ?? blankQuiz();
  return `<section class="au-culture-quiz">
    <label class="au-switch"><span>随堂提问</span><input data-aux-quiz-toggle type="checkbox" role="switch"${quiz ? ' checked' : ''}></label>
    <fieldset class="au-culture-quiz-fields" data-aux-quiz${quiz ? '' : ' hidden disabled'}>
      <legend class="sr-only">随堂提问设置</legend>
      ${input('题干', 'quiz-prompt', item.prompt, { required: true })}
      ${item.choices.map((choice, index) => `<div class="au-culture-option">
        <input type="radio" name="culture-answer" aria-label="将 ${String.fromCharCode(65 + index)} 设为正确答案" value="${index}"${item.correctIndex === index ? ' checked' : ''}>
        ${input(`选项 ${String.fromCharCode(65 + index)}`, `quiz-choice-${index}`, choice, { required: true })}
      </div>`).join('')}
      ${textarea('答对怎么讲', 'quiz-feedback', item.feedback, { required: true })}
      ${textarea('答错怎么提示', 'quiz-correction', item.correction, { required: true })}
    </fieldset>
  </section>`;
}

function cultureFields(draft) {
  const image = draft.image?.src;
  const source = draft.source?.url?.startsWith('https://') ? draft.source : null;
  return `<fieldset class="au-culture-fields" data-aux-culture-fields${draft.enabled ? '' : ' hidden disabled'}>
    <legend class="sr-only">文化常识讲解设置</legend>
    <div class="au-culture-intro${image ? ' has-image' : ''}">
      <div>${input('主题', 'culture-title', draft.title, { required: true, limit: 64 })}
        ${source ? `<a class="au-culture-source" href="${esc(source.url)}" target="_blank" rel="noopener noreferrer">${icon('link', 15)}${esc(source.label)}</a>` : ''}
      </div>
      ${image ? `<figure class="au-culture-image"><img src="${esc(image)}" alt="${esc(draft.image.alt ?? '')}" loading="lazy"></figure>` : ''}
    </div>
    <section class="au-step-editor" data-aux-culture-steps>
      <h2>板书步骤</h2>
      ${stepsFields(draft.steps, true)}
    </section>
    ${cultureQuiz(draft.quiz, draft.quizDraft)}
  </fieldset>`;
}

export function cultureEditor(draft, { approved = false, dirty = false } = {}) {
  const status = dirty ? '草稿 · 待确认' : approved ? '已确认' : '待确认';
  return `<form class="au-editor au-culture-editor" data-au-culture>
    <div class="au-editor-heading"><h1>文化常识</h1><span class="au-status" data-au-status>${status}</span></div>
    <label class="au-switch"><span>在考点精讲后加入文化常识</span><input data-aux-culture-toggle type="checkbox" role="switch"${draft.enabled ? ' checked' : ''}></label>
    ${cultureFields(draft)}
    <div class="au-editor-actions"><button class="btn" type="button" data-au-action="preview"${draft.enabled ? '' : ' disabled'}>预览课堂</button><button class="btn primary" type="submit">确认文化常识</button></div>
  </form>`;
}

export function readCulture(form, fallback) {
  const savedQuiz = fallback.quiz ?? fallback.quizDraft ?? blankQuiz();
  const cultureEnabled = form.querySelector('[data-aux-culture-toggle]').checked;
  const quizEnabled = form.querySelector('[data-aux-quiz-toggle]').checked;
  const editedQuiz = {
    prompt: valueOf(form, 'quiz-prompt'),
    choices: savedQuiz.choices.map((_, index) => valueOf(form, `quiz-choice-${index}`)),
    correctIndex: Number(form.elements.namedItem('culture-answer').value),
    feedback: valueOf(form, 'quiz-feedback'),
    correction: valueOf(form, 'quiz-correction'),
  };
  const hasQuizContent = editedQuiz.prompt || editedQuiz.feedback || editedQuiz.correction || editedQuiz.choices.some(Boolean);
  return {
    ...fallback,
    enabled: cultureEnabled,
    title: valueOf(form, 'culture-title'),
    steps: readSteps(form.querySelector('[data-aux-culture-steps]'), true),
    quiz: quizEnabled ? editedQuiz : undefined,
    quizDraft: !quizEnabled && hasQuizContent ? editedQuiz : undefined,
  };
}

export function bindCulture(form, { getDefaults, onChange } = {}) {
  const editor = form.querySelector('[data-aux-culture-steps]');
  const enable = form.querySelector('[data-aux-culture-toggle]');
  const quizToggle = form.querySelector('[data-aux-quiz-toggle]');
  const first = form.querySelector('[data-aux-culture-fields]');
  const quiz = form.querySelector('[data-aux-quiz]');
  const preview = form.querySelector('[data-au-action="preview"]');
  const hasSteps = () => Boolean(editor.querySelector('[data-aux-step]'));
  const syncPreview = () => { preview.disabled = !enable.checked || !hasSteps(); };
  const changed = () => {
    syncPreview();
    onChange?.();
  };
  syncPreview();
  bindSteps(editor, { getDefaults, onChange: changed, culture: true });
  enable.addEventListener('change', () => {
    first.hidden = first.disabled = !enable.checked;
    if (enable.checked && !hasSteps()) editor.querySelector('[data-aux-action="add"]').click();
    else changed();
  });
  quizToggle.addEventListener('change', () => {
    quiz.hidden = quiz.disabled = !quizToggle.checked;
    onChange?.();
  });
  form.addEventListener('submit', (event) => {
    if (enable.checked && !hasSteps()) {
      event.preventDefault();
      event.stopImmediatePropagation();
      editor.querySelector('[data-aux-action="add"]').click();
    }
  }, { capture: true });
}
