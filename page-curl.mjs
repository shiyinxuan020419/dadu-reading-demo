const samples = Array.from({ length: 9 }, (_, index) => index / 8);
const foldDuration = 385;
const frameCount = 24;
const pct = (value) => `${(value * 100).toFixed(2)}%`;

function outline(points) {
  return `polygon(${points.map(([x, y]) => `${pct(x)} ${pct(y)}`).join(', ')})`;
}

export function curlFrame(progress, direction, width, height) {
  const p = Math.max(0, Math.min(1, progress));
  const lift = Math.sin(Math.PI * p) ** .68;
  const aspect = Math.min(.81, height / width);
  const tilt = aspect * .43 * lift;
  const cornerLead = p < .37 ? aspect * .1 * Math.sin(Math.PI * p / .37) : 0;
  const band = Math.min(56 / width, .085, aspect * .14) * lift;
  const axis = 1 - 1.06 * p;
  const point = (x, y) => [direction < 0 ? 1 - x : x, y];
  const frontX = (y) => axis + tilt * (.94 - 1.85 * y)
    + cornerLead * (1 - y) - band * .39 * Math.sin(Math.PI * y);
  const edge = samples.map((y) => point(frontX(y), y));
  const back = samples.map((y) => point(frontX(y) - band * (.35 + .65 * Math.sin(Math.PI * y)), y));
  const backEdge = samples.map((y) => point(frontX(y) + band * .045, y)).reverse();
  const normal = Math.atan(tilt * 1.85 * width / height);
  const angle = 90 + normal * 180 / Math.PI;
  const projection = Math.cos(normal) * width + Math.sin(normal) * height;
  const stopAt = .5 + (frontX(.5) - .5) * Math.cos(normal) * width / projection;

  return {
    front: outline([point(0, 0), ...edge, point(0, 1)]),
    back: outline([...back, ...backEdge]),
    angle: `${(direction < 0 ? 360 - angle : angle).toFixed(2)}deg`,
    ribbon: pct(band * Math.cos(normal) * width / projection),
    stopAt: pct(stopAt),
  };
}

function positionSurface(className, area, isDark, host = document.body) {
  const surface = document.createElement('div');
  surface.className = className;
  surface.setAttribute('aria-hidden', 'true');
  surface.style.setProperty('--curl-left', `${area.left}px`);
  surface.style.setProperty('--curl-top', `${area.top}px`);
  surface.style.setProperty('--curl-width', `${area.width}px`);
  surface.style.setProperty('--curl-height', `${area.height}px`);
  if (isDark) surface.dataset.dark = '';
  host.append(surface);
  return surface;
}

function foldProperties(frame) {
  return {
    clipPath: frame.back,
    '--curl-angle': frame.angle,
    '--curl-stop': frame.stopAt,
    '--curl-ribbon': frame.ribbon,
  };
}

export function makeCurlPreview(element) {
  const host = element.closest('#app') || element;
  const area = host.getBoundingClientRect();
  const isDark = element.matches('.rd-player, .rd-paragraph') || Boolean(element.querySelector('.cb-board'));
  host.querySelector('.page-curl-preview')?.remove();
  const paper = positionSurface('page-curl-preview', area, isDark, host);
  let progress = 0;
  let direction = 1;

  return {
    update(dx, side) {
      progress = Math.min(.125, Math.abs(dx) / area.width * .52);
      direction = side;
      const frame = curlFrame(progress, direction, area.width, area.height);
      paper.style.clipPath = frame.back;
      paper.style.setProperty('--curl-angle', frame.angle);
      paper.style.setProperty('--curl-stop', frame.stopAt);
      paper.style.setProperty('--curl-ribbon', frame.ribbon);
    },
    get progress() { return progress; },
    retract() {
      if (!paper.animate || !progress) {
        paper.remove();
        return;
      }
      const frames = [progress, progress / 2, 0].map((p) =>
        foldProperties(curlFrame(p, direction, area.width, area.height)));
      const cleanup = () => paper.remove();
      paper.animate(frames, { duration: 130, easing: 'ease-out', fill: 'both' }).finished.then(cleanup, cleanup);
    },
    remove() { paper.remove(); },
  };
}

export function mountSheetFold(root) {
  const area = root.getBoundingClientRect();
  const isDark = Boolean(root.querySelector('.cb-board, .rd-player, .rd-paragraph'));
  const marker = positionSurface('page-curl-marker', area, isDark);
  if (isDark) document.documentElement.dataset.pageCurlTone = 'dark';
  const animations = [];

  return {
    animate(direction, initialProgress = 0) {
      const front = [];
      const back = [];
      for (let index = 0; index <= frameCount; index += 1) {
        const progress = initialProgress + (1 - initialProgress) * index / frameCount;
        const frame = curlFrame(progress, direction, area.width, area.height);
        front.push({ clipPath: frame.front });
        back.push(foldProperties(frame));
      }
      const play = (keyframes, pseudoElement, id) => {
        const animation = document.documentElement.animate(keyframes, {
          pseudoElement,
          duration: foldDuration,
          easing: 'cubic-bezier(.38, .12, .28, 1)',
          fill: 'both',
        });
        animation.id = id;
        animations.push(animation);
      };
      play(front, '::view-transition-old(dadu-sheet)', 'dadu-paper-front');
      play(back, '::view-transition-new(dadu-fold)', 'dadu-paper-fold');
    },
    remove() {
      marker.remove();
      animations.forEach((animation) => animation.cancel());
      delete document.documentElement.dataset.pageCurlTone;
    },
  };
}
