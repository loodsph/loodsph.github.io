(function () {
  'use strict';

  const bar = document.getElementById('reading-progress');
  const content = document.querySelector('.post-content');
  if (!bar || !content) return;

  const fill = bar.querySelector('.reading-progress__fill');
  let pending = false;
  let lastPercent = -1;

  function update() {
    pending = false;
    // Complete when the end of the article reaches the viewport, before related posts/footer.
    const scrollTop = window.scrollY;
    const articleEnd = scrollTop + content.getBoundingClientRect().bottom;
    const distance = articleEnd - window.innerHeight;
    const progress = distance > 0 ? Math.max(0, Math.min(1, scrollTop / distance)) : 1;
    fill.style.transform = 'scaleX(' + progress + ')';

    const percent = Math.round(progress * 100);
    if (percent !== lastPercent) {
      bar.setAttribute('aria-valuenow', String(percent));
      lastPercent = percent;
    }
  }

  function scheduleUpdate() {
    if (pending) return;
    pending = true;
    window.requestAnimationFrame(update);
  }

  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleUpdate);
  window.addEventListener('pageshow', scheduleUpdate);
  window.addEventListener('load', scheduleUpdate);
  content.addEventListener('toggle', scheduleUpdate, true);
  content.addEventListener('load', scheduleUpdate, true);

  // Images, open sections and interactive widgets can change the article's height.
  if ('ResizeObserver' in window) {
    const observer = new ResizeObserver(scheduleUpdate);
    observer.observe(document.querySelector('article.post') || content);
    observer.observe(content);
  }
  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', scheduleUpdate);
  }

  update();
})();
