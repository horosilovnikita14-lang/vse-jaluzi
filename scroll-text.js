// A soft reading edge travels through the existing words in document order.
(() => {
  const selector = '.product-banner-copy h2, .product-banner-copy p, #compare-title, .model-description h3, .model-description p';
  const paragraphs = new Map();
  let frame = 0;
  let previousTime = 0;

  function prepare(element) {
    const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    let offset = 0;
    for (const node of nodes) {
      const fragment = document.createDocumentFragment();
      for (const part of node.data.split(/(\s+)/u)) {
        if (!part.trim()) { fragment.append(part); continue; }
        const word = document.createElement('span');
        word.className = 'read-word';
        word.style.setProperty('--start', offset);
        word.style.setProperty('--length', part.length);
        word.textContent = part;
        fragment.append(word);
        offset += part.length;
      }
      node.replaceWith(fragment);
    }
    const progress = paragraphs.get(element)?.progress ?? null;
    paragraphs.set(element, {length: offset, progress, ink: ''});
  }

  function draw(now) {
    frame = 0;
    const viewport = document.documentElement.clientHeight;
    const maxScroll = Math.max(0, document.scrollingElement.scrollHeight - viewport);
    const scroll = Math.min(maxScroll, Math.max(0, window.scrollY));
    const step = 1 - Math.exp(-Math.min(now - previousTime, 50) / 78);
    previousTime = now;
    let moving = false;
    for (const [element, state] of paragraphs) {
      const box = element.getBoundingClientRect();
      const top = box.top + window.scrollY;
      // Leave space to finish even if this paragraph is in the last viewport.
      const end = Math.min(top + box.height - viewport * .51, maxScroll - 24);
      const start = Math.min(top - viewport * .93, end - viewport * .29);
      const target = Math.max(0, Math.min(1, (scroll - start) / (end - start)));
      if (state.progress === null || Math.abs(target - state.progress) < .001) {
        state.progress = target;
      } else {
        state.progress += (target - state.progress) * step;
        moving = true;
      }
      // Include the full feather on both ends so the first and last letters settle.
      const ink = (state.progress * (state.length + 8) - 4).toFixed(3);
      if (ink !== state.ink) {
        element.style.setProperty('--read', ink);
        state.ink = ink;
      }
    }
    if (moving) frame = requestAnimationFrame(draw);
  }

  function schedule() {
    if (frame) return;
    previousTime = performance.now() - 16;
    frame = requestAnimationFrame(draw);
  }

  document.querySelectorAll(selector).forEach(prepare);
  const changes = new MutationObserver(records => {
    for (const element of new Set(records.map(record => record.target))) {
      if (!element.querySelector('.read-word')) prepare(element);
    }
    schedule();
  });
  document.querySelectorAll('.model-description h3, .model-description p')
    .forEach(el => changes.observe(el, {childList:true}));
  new ResizeObserver(schedule).observe(document.body);
  addEventListener('scroll', schedule, {passive:true});
  addEventListener('resize', schedule);
  document.fonts.ready.then(schedule);
  draw(performance.now());
})();
