import { renderClassroomBoard, revealCurrentBoardLine, updateClassroomBoardStatus } from './classroom-board.mjs';

const sessions = new WeakMap();

function playbackSession(root, reportKey) {
  let session = sessions.get(root);
  if (!session || session.reportKey !== reportKey) {
    session = { reportKey, replayPositions: {}, playNext: false };
    sessions.set(root, session);
  }
  return session;
}

export function queueBoardPlayback(ctx, state) {
  playbackSession(ctx.root, state.reportKey).playNext = true;
}

export function renderTeachingBoard(ctx, state, key, props, { replay = false, openAtEnd = false } = {}) {
  const session = playbackSession(ctx.root, state.reportKey);
  const positions = replay ? session.replayPositions : (state.boardPositions ||= {});
  const saved = positions[key];
  const lastIndex = props.steps.length - 1;
  const index = Math.min(lastIndex, Math.max(0, saved?.index ?? (openAtEnd ? lastIndex : 0)));
  const unlockedIndex = Math.min(lastIndex, Math.max(index, saved?.unlockedIndex ?? index));
  session.slide = { positions, key, index, unlockedIndex, steps: props.steps, fallbackSpeech: props.speech };
  return renderClassroomBoard({
    ...props,
    index,
    unlockedIndex,
    controls: index === lastIndex ? props.controls : '',
    speech: props.steps[index]?.narration || props.steps[index]?.body || props.speech,
  });
}

export function mountTeachingBoard(ctx, state) {
  const board = ctx.root.querySelector('[data-class-board]');
  if (!board) return null;
  revealCurrentBoardLine(board);
  const session = playbackSession(ctx.root, state.reportKey);
  const { positions, key, index, unlockedIndex, steps, fallbackSpeech } = session.slide;
  if (ctx.bindPages && index === 0 && steps.length > 1) {
    board.querySelector('.cb-progress')?.insertAdjacentHTML('afterend', '<span class="cl-step-hint" aria-hidden="true">左滑看下一步</span>');
  }
  let status = 'idle';
  let generation = 0;
  let leadIn;

  function paintStatus(nextStatus) {
    status = nextStatus;
    if (board.isConnected) updateClassroomBoardStatus(board, status);
  }

  function jump(target, continuePlaying, focus) {
    if (!board.isConnected || target < 0 || target >= steps.length || target === index) return;
    clearTimeout(leadIn);
    generation += 1;
    ctx.stopSpeech();
    positions[key] = { index: target, unlockedIndex: Math.max(unlockedIndex, target) };
    ctx.save();
    session.playNext = continuePlaying;
    ctx.render();
    if (focus) {
      const nextBoard = ctx.root.querySelector('[data-class-board]');
      const successor = nextBoard?.querySelector(`${focus}:not(:disabled)`);
      (successor || nextBoard?.querySelector('[data-board-action="play"]'))?.focus({ preventScroll: true });
    }
  }

  function play() {
    if (board.querySelector('.cl-listening')) return;
    const narration = board.querySelector('[data-cl-speech]')?.textContent.trim()
      || steps[index].narration || fallbackSpeech || steps[index].body;
    if (!narration) return;
    const attempt = ++generation;
    paintStatus('loading');
    void ctx.say(narration, { onStart: () => {
      if (attempt === generation && status !== 'paused') paintStatus('playing');
    }}).then((spoken) => {
      if (!board.isConnected || attempt !== generation || status === 'paused') return;
      if (spoken && index + 1 < steps.length) {
        leadIn = setTimeout(() => jump(index + 1, true), 650);
      } else paintStatus('idle');
    });
  }

  if (session.playNext) {
    session.playNext = false;
    play();
  }

  return (target, { moveFocus = true } = {}) => {
    const action = target.dataset.boardAction;
    if (action === 'play') {
      if (status === 'loading' || status === 'playing' || leadIn) {
        clearTimeout(leadIn);
        leadIn = undefined;
        ctx.pauseSpeech();
        paintStatus('paused');
      } else if (status === 'paused' && ctx.resumeSpeech()) paintStatus('playing');
      else play();
      return true;
    }
    const continuing = status === 'loading' || status === 'playing' || Boolean(leadIn);
    if (action === 'previous' || action === 'next') {
      jump(index + (action === 'next' ? 1 : -1), continuing, moveFocus && `[data-board-action="${action}"]`);
      return true;
    }
    if (target.hasAttribute('data-board-step')) {
      const selected = Number(target.dataset.boardStep);
      if (Number.isInteger(selected) && selected <= unlockedIndex) {
        jump(selected, continuing, moveFocus && `[data-board-step="${selected}"]`);
      }
      return true;
    }
    return false;
  };
}
