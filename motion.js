const page = document.documentElement;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const desktop = window.matchMedia('(min-width: 801px)');
const heroPhoto = document.querySelector('.hero-photo');
const heroImage = heroPhoto.querySelector('.hero-image');

// One photograph and one continuous silhouette. Both contours are expressed
// in the image coordinate space, so the open casement cannot detach on resize.
const sash = [[68,74],[72,70],[82,69],[82,40],[90,36],[101,41],
  [430,228],[433,237],[434,985],[431,994],[108,1164],[101,1165],
  [89,1170],[83,1167],[82,1144],[69,1142]];

function fitHeroPhoto() {
  const width = heroPhoto.clientWidth;
  const height = heroPhoto.clientHeight;
  if (!width || !height || !heroImage.naturalWidth) return;
  if (!desktop.matches) {
    heroImage.removeAttribute('style');
    return;
  }

  const scale = Math.max(width / (1254 - 147), height / 1254);
  const x = width - 1254 * scale;
  const y = Math.max(height - 1254 * scale, Math.min(0, height / 2 - 602 * scale));
  const left = -x, top = -y, right = left + width, bottom = top + height;
  const radius = Math.min(29, width * .042);
  const rect = [
    'M', left + radius, top, 'H', right - radius, 'Q', right, top, right, top + radius,
    'V', bottom - radius, 'Q', right, bottom, right - radius, bottom,
    'H', left + radius, 'Q', left, bottom, left, bottom - radius,
    'V', top + radius, 'Q', left, top, left + radius, top, 'Z'
  ].join(' ');
  const contour = sash.map(([sx, sy], i) => (i ? 'L' : 'M') + sx * scale + ' ' + sy * scale).join(' ') + ' Z';
  Object.assign(heroImage.style, {
    width: 1254 * scale + 'px', height: 1254 * scale + 'px',
    left: x + 'px', top: y + 'px', clipPath: "path('" + rect + ' ' + contour + "')"
  });
}

if (typeof ResizeObserver === 'function') new ResizeObserver(fitHeroPhoto).observe(heroPhoto);
heroImage.addEventListener('load', fitHeroPhoto);
desktop.addEventListener('change', fitHeroPhoto);
if (heroImage.complete) fitHeroPhoto();

const revealItems = document.querySelectorAll('[data-reveal]');
const inkText = document.querySelector('[data-scroll-ink]');
const words = inkText ? inkText.textContent.trim().split(/\s+/) : [];
const wordElements = words.map((word) => {
  const span = document.createElement('span');
  span.className = 'word';
  span.textContent = word;
  return span;
});

if (inkText) inkText.replaceChildren(...wordElements.flatMap((word, index) => index ? [' ', word] : [word]));

if (typeof IntersectionObserver === 'function') {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('in-view');
      revealObserver.unobserve(entry.target);
    });
  }, { threshold: .12 });
  revealItems.forEach((element) => revealObserver.observe(element));

  function setMotionPreference() {
    page.classList.toggle('with-motion', !reduceMotion.matches);
    if (reduceMotion.matches) wordElements.forEach((word) => word.style.removeProperty('--ink'));
  }

  let pending = false;
  function paintWords() {
    pending = false;
    if (!inkText || reduceMotion.matches) return;
    const rect = inkText.getBoundingClientRect();
    const length = Math.max(175, Math.min(290, rect.height + 110));
    const illuminated = ((window.innerHeight * .93 - rect.top) / length) * (words.length + 2);
    wordElements.forEach((word, index) => {
      const percent = Math.max(0, Math.min(100, (illuminated - index) * 55));
      word.style.setProperty('--ink', percent + '%');
    });
  }

  function queueInk() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(paintWords);
  }

  setMotionPreference();
  reduceMotion.addEventListener('change', () => { setMotionPreference(); queueInk(); });
  window.addEventListener('scroll', queueInk, { passive: true });
  window.addEventListener('resize', queueInk);
  queueInk();
}
document.body.classList.add('loaded');







