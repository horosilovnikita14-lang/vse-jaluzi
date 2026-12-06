const page = document.documentElement;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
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







