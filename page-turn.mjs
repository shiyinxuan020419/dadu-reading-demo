import { makeCurlPreview, mountSheetFold } from './page-curl.mjs';

const interactive = 'a, button, input, select, textarea, summary, [contenteditable], [data-no-page-swipe], video[controls]';
const motionQuery = '(prefers-reduced-motion: reduce)';
let releasedCurl;

export function pageSwipeDirection(dx, dy, width) {
  const required = Math.min(100, Math.max(52, width * .115));
  if (Math.abs(dx) < required || Math.abs(dx) < Math.abs(dy) * 1.35) return 0;
  return dx < 0 ? 1 : -1;
}

export function bindPages(element, { previous, next, previewFold = () => true }) {
  if (!element || (!previous && !next)) return;
  element.dataset.pageSwipe = '';
  let gesture;
  let preview;
  let suppressClick = false;

  function clear(retract = false) {
    gesture = undefined;
    if (retract) preview?.retract();
    else preview?.remove();
    preview = undefined;
    element.classList.remove('page-is-dragging');
  }

  element.addEventListener('pointerdown', (event) => {
    if (!event.isPrimary || event.button !== 0) return;
    suppressClick = false;
    releasedCurl = undefined;
    if (document.fullscreenElement || document.webkitFullscreenElement
      || document.querySelector('dialog[open]') || event.target.closest(interactive)) return;
    if (event.target.closest('video')?.webkitDisplayingFullscreen) return;
    gesture = { id: event.pointerId, x: event.clientX, y: event.clientY, width: element.clientWidth };
  });

  element.addEventListener('pointermove', (event) => {
    if (!gesture || event.pointerId !== gesture.id) return;
    const dx = event.clientX - gesture.x;
    const dy = event.clientY - gesture.y;
    if (!gesture.horizontal) {
      if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx) * 1.1) {
        clear();
        return;
      }
      if (Math.abs(dx) < 12 || Math.abs(dx) < Math.abs(dy) * 1.35) return;
      gesture.horizontal = true;
      try { element.setPointerCapture(event.pointerId); } catch { /* The browser may have cancelled the pointer. */ }
    }
    if (event.cancelable) event.preventDefault();
    element.classList.add('page-is-dragging');
    const direction = dx < 0 ? 1 : -1;
    const allowed = dx < 0 ? next : previous;
    if (allowed && previewFold(direction) && !matchMedia(motionQuery).matches) {
      preview ||= makeCurlPreview(element);
      preview.update(dx, direction);
    } else if (preview) {
      preview.remove();
      preview = undefined;
    }
  });

  element.addEventListener('pointerup', (event) => {
    if (!gesture || event.pointerId !== gesture.id) return;
    const direction = gesture.horizontal ? pageSwipeDirection(event.clientX - gesture.x, event.clientY - gesture.y, gesture.width) : 0;
    suppressClick = gesture.horizontal;
    const action = direction > 0 ? next : direction < 0 ? previous : undefined;
    if (action && preview) releasedCurl = { direction, progress: preview.progress, time: performance.now() };
    clear(!action);
    action?.();
  });
  element.addEventListener('pointercancel', (event) => {
    if (gesture?.id === event.pointerId) clear();
  });
  element.addEventListener('lostpointercapture', (event) => {
    if (event.target === element && gesture?.id === event.pointerId) clear();
  });
  element.addEventListener('dragstart', (event) => {
    if (gesture) event.preventDefault();
  });
  element.addEventListener('click', (event) => {
    if (!suppressClick || event.detail === 0) return;
    suppressClick = false;
    event.preventDefault();
    event.stopImmediatePropagation();
  }, true);
}

export function createPageTurns(root) {
  let active;
  let updating = false;
  let afterHash;

  function turnPage(direction, change) {
    const pending = releasedCurl;
    releasedCurl = undefined;
    const initialProgress = pending?.direction === direction && performance.now() - pending.time < 200 ? pending.progress : 0;
    if (updating || document.visibilityState === 'hidden' || matchMedia(motionQuery).matches) return change();
    if (active) {
      active.cancelled = true;
      active.transition.skipTransition();
      active.unlock();
      return change();
    }
    if (typeof document.startViewTransition !== 'function' || !globalThis.KeyframeEffect
      || !('pseudoElement' in KeyframeEffect.prototype)) return change();
    const fold = mountSheetFold(root);
    document.documentElement.dataset.pageTurn = direction < 0 ? 'previous' : 'next';
    // The outgoing text fields must not receive keystrokes intended for the next page.
    const fields = Array.from(root.querySelectorAll('textarea:not([readonly]), input:not([type]):not([readonly]), input[type="text"]:not([readonly])'));
    fields.forEach((field) => { field.readOnly = true; });
    const turn = {
      cancelled: false,
      transition: null,
      unlock: () => fields.forEach((field) => { field.readOnly = false; }),
    };
    const transition = document.startViewTransition(async () => {
      if (turn.cancelled) return;
      updating = true;
      try {
        const hash = location.hash;
        change();
        if (location.hash !== hash) {
          await new Promise((resolve) => {
            const timeout = setTimeout(resolve, 180);
            afterHash = () => { clearTimeout(timeout); resolve(); };
          });
          afterHash = undefined;
        }
      } finally {
        turn.unlock();
        updating = false;
      }
    });
    turn.transition = transition;
    active = turn;
    const finish = () => {
      fold.remove();
      turn.unlock();
      if (active !== turn) return;
      active = undefined;
      delete document.documentElement.dataset.pageTurn;
    };
    transition.finished.then(finish, finish);
    transition.ready.then(() => {
      if (active === turn && !turn.cancelled) fold.animate(direction, initialProgress);
    }, () => {});
  }

  function updateAfterHash(direction, change) {
    if (updating) {
      try { change(); } finally { afterHash?.(); }
    } else if (direction) turnPage(direction, change);
    else change();
  }

  return { turnPage, updateAfterHash };
}
