import { esc, icon, teacherArt } from './ui.mjs';

function marked(text, highlights) {
  const words = [...new Set((Array.isArray(highlights) ? highlights : [highlights]).filter(Boolean))];
  if (!words.length) return esc(text);
  const literals = words.sort((first, second) => second.length - first.length)
    .map((word) => word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const pieces = String(text ?? '').split(new RegExp(`(${literals.join('|')})`, 'g'));
  return pieces.map((piece, index) => index % 2 ? `<mark>${esc(piece)}</mark>` : esc(piece)).join('');
}

function renderLine(step, position, current, map) {
  const label = map ? step.label || step.title : step.title;
  return `<li class="cb-line${current ? ' cb-current' : ''}"${current ? ' aria-current="step"' : ''}>
    ${map ? '<span class="cb-connector" aria-hidden="true"></span>' : `<span class="cb-line-number" aria-hidden="true">${position + 1}</span>`}
    <div class="cb-line-copy"><h3>${marked(label, step.highlight)}</h3>
      ${step.body ? `<p>${marked(step.body, step.highlight)}</p>` : ''}
      ${step.quote ? `<blockquote>${marked(step.quote, step.highlight)}</blockquote>` : ''}
    </div>
  </li>`;
}

function renderCue(cue) {
  if (typeof cue === 'string' && cue) return `<figcaption class="cb-caption">${esc(cue)}</figcaption>`;
  if (!cue?.label || !Number.isFinite(cue.x) || !Number.isFinite(cue.y)) return '';
  const x = Math.max(12, Math.min(88, cue.x));
  const y = Math.max(14, Math.min(86, cue.y));
  return `<figcaption class="cb-cue" style="--cue-x:${x}%;--cue-y:${y}%">${esc(cue.label)}</figcaption>`;
}

function figureFor(visibleSteps, current, art) {
  const illustratedStep = visibleSteps.findLast(({ image }) => image);
  const image = illustratedStep?.image || art?.src;
  if (!image) return '';
  const alt = illustratedStep?.imageAlt || art?.alt || '';
  const contain = (illustratedStep?.imageFit || art?.fit) === 'contain';
  return `<figure class="cb-figure${contain ? ' cb-contain' : ''}"><img src="${esc(image)}" alt="${esc(alt)}" draggable="false">${renderCue(current.cue)}</figure>`;
}

const playOptions = {
  idle: ['play', '播放讲解'],
  loading: ['pause', '暂停'],
  playing: ['pause', '暂停'],
  paused: ['play', '继续听'],
};

export function updateClassroomBoardStatus(boardElement, status) {
  if (!boardElement || !Object.hasOwn(playOptions, status)) return;
  boardElement.dataset.boardStatus = status;
  const button = boardElement.querySelector('[data-board-action="play"]');
  if (!button) return;
  const [symbol, label] = playOptions[status];
  button.innerHTML = `${icon(symbol, 18)}<span>${label}</span>`;
}

export function revealCurrentBoardLine(boardElement) {
  const canvas = boardElement?.querySelector('.cb-canvas');
  const writing = canvas?.querySelector('.cb-writing');
  const scrollArea = writing && writing.scrollHeight > writing.clientHeight ? writing : canvas;
  const current = scrollArea?.querySelector('.cb-current');
  if (!current || scrollArea.scrollHeight <= scrollArea.clientHeight) return;
  const viewport = scrollArea.getBoundingClientRect();
  const line = current.getBoundingClientRect();
  if (line.top < viewport.top) scrollArea.scrollTop -= viewport.top - line.top;
  else if (line.bottom > viewport.bottom) {
    scrollArea.scrollTop += Math.min(line.bottom - viewport.bottom + 8, line.top - viewport.top);
  }
}

function transport({ status, steps, index, unlockedIndex, canAdvance, controls }) {
  const [symbol, label] = playOptions[status] ?? playOptions.idle;
  const dots = steps.map((step, position) => `<button type="button" class="cb-dot" data-board-step="${position}"
    aria-label="第 ${position + 1} 步 ${esc(step.title)}"${position === index ? ' aria-current="step"' : ''}${position > unlockedIndex ? ' disabled' : ''}>
    <span>${position + 1}</span></button>`).join('');
  return `<div class="cb-transport">
    <div class="cb-nav" aria-label="讲解播放控制">
      <button type="button" class="cb-nav-icon" data-board-action="previous" aria-label="上一步"${index === 0 ? ' disabled' : ''}>${icon('back', 17)}</button>
      <button type="button" class="cb-play" data-board-action="play">${icon(symbol, 18)}<span>${label}</span></button>
      <button type="button" class="cb-nav-icon" data-board-action="next" aria-label="下一步"${!canAdvance || index === steps.length - 1 ? ' disabled' : ''}>${icon('arrow', 17)}</button>
    </div>
    <div class="cb-progress" aria-label="讲解进度">${dots}</div>
    ${controls ? `<div class="cb-actions">${controls}</div>` : ''}
  </div>`;
}

export function renderClassroomBoard({
  mode = 'board', title, subtitle = '', steps, index = 0, unlockedIndex = index,
  playing = false, status = playing ? 'playing' : 'idle', canAdvance = true, interactive = true,
  art, speech, controls = '',
}) {
  if (!steps?.length) return '';
  const active = Math.max(0, Math.min(index, steps.length - 1));
  const visible = steps.slice(0, active + 1);
  const step = steps[active];
  const map = mode === 'map';
  const figure = figureFor(visible, step, art);
  const caption = speech ?? step.narration ?? '';
  const lines = visible.map((line, position) => renderLine(line, position, position === active, map)).join('');
  return `<section class="cb-board${map ? ' cb-map' : ''}" data-class-board data-board-status="${esc(status)}" aria-label="${esc(title || (map ? '思维导图' : '课堂板书'))}">
    <div class="cb-canvas">
      <header class="cb-heading"><span class="cb-mode">${icon(map ? 'link' : 'pen', 15)}${map ? '思维导图' : '课堂板书'}</span>
        ${subtitle ? `<span class="cb-subtitle">${esc(subtitle)}</span>` : ''}
        ${!map && title ? `<h2>${esc(title)}</h2>` : ''}
      </header>
      <div class="cb-visuals${figure ? ' cb-has-art' : ''}">
        <div class="cb-writing">
          ${map ? `<div class="cb-root"><span>${esc(title)}</span></div>` : ''}
          <ol class="cb-lines" aria-label="${map ? '思维导图分支' : '板书内容'}">${lines}</ol>
        </div>
        ${figure}
      </div>
    </div>
    <div class="cb-narration" aria-live="polite"><span class="cb-wave" aria-hidden="true"><i></i><i></i><i></i><i></i></span><p data-cl-speech>${esc(caption)}</p>${teacherArt({ className: 'cb-teacher', alt: '' })}</div>
    ${interactive ? transport({ status, steps, index: active, unlockedIndex, canAdvance, controls }) : controls}
  </section>`;
}
