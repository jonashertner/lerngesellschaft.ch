/*
 * Lerngesellschaft: /ansatz/ & /en/approach/ reading progress, sticky marginalia & citation peeks
 */
(() => {
  'use strict';

  const progressBar = document.getElementById('progress-bar');
  function updateProgress() {
    if (!progressBar) return;
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const ratio = Math.max(0, Math.min(1, scrollTop / maxScroll));
    progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
  }
  window.addEventListener('scroll', updateProgress, { passive: true });
  window.addEventListener('resize', updateProgress, { passive: true });

  const railItems = Array.from(document.querySelectorAll('.rail-item'));
  const sections = railItems
    .map((item) => document.getElementById(item.getAttribute('data-section')))
    .filter(Boolean);

  function setActiveSection(id) {
    railItems.forEach((item) => {
      item.classList.toggle('is-active', item.getAttribute('data-section') === id);
    });
  }

  if ('IntersectionObserver' in window && sections.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-12% 0px -62% 0px', threshold: 0.01 }
    );
    sections.forEach((sec) => observer.observe(sec));
  }

  const peekEl = document.getElementById('cite-peek');
  const peekAuthor = document.getElementById('cite-peek-author');
  const peekWork = document.getElementById('cite-peek-work');
  const peekMeta = document.getElementById('cite-peek-meta');
  let activeCiteRef = null;
  let hideTimer = 0;

  function showCitePeek(refEl) {
    const num = refEl.getAttribute('data-cite');
    const src = document.getElementById(`src-${num}`);
    if (!src || !peekEl) return;

    clearTimeout(hideTimer);
    activeCiteRef = refEl;
    peekAuthor.textContent = src.querySelector('.src-author')?.textContent || '';
    peekWork.textContent = src.querySelector('.src-work')?.textContent || '';
    peekMeta.textContent = src.querySelector('.src-meta')?.textContent || '';

    peekEl.setAttribute('aria-hidden', 'false');
    const r = refEl.getBoundingClientRect();
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const w = peekEl.offsetWidth || 330;
    const h = peekEl.offsetHeight || 110;

    let left = Math.max(16, Math.min(vw - w - 16, r.left - w * 0.35));
    let top = r.top - h - 12;
    if (top < 16) top = r.bottom + 12;
    if (top + h > vh - 16) top = Math.max(16, vh - h - 16);

    peekEl.style.left = `${Math.round(left)}px`;
    peekEl.style.top = `${Math.round(top)}px`;

    requestAnimationFrame(() => {
      if (activeCiteRef === refEl) peekEl.classList.add('is-visible');
    });
  }

  function hideCitePeek() {
    clearTimeout(hideTimer);
    hideTimer = setTimeout(() => {
      activeCiteRef = null;
      if (peekEl) {
        peekEl.classList.remove('is-visible');
        peekEl.setAttribute('aria-hidden', 'true');
      }
    }, 65);
  }

  function highlightSource(num) {
    document.querySelectorAll('.source-item.is-highlighted').forEach((el) => {
      el.classList.remove('is-highlighted');
    });
    const target = document.getElementById(`src-${num}`);
    if (!target) return;
    target.classList.add('is-highlighted');
    setTimeout(() => target.classList.remove('is-highlighted'), 2200);
  }

  document.querySelectorAll('.cite-ref').forEach((ref) => {
    ref.addEventListener('pointerenter', () => showCitePeek(ref));
    ref.addEventListener('pointerleave', hideCitePeek);
    ref.addEventListener('focus', () => showCitePeek(ref));
    ref.addEventListener('blur', hideCitePeek);
    ref.addEventListener('click', () => {
      hideCitePeek();
      highlightSource(ref.getAttribute('data-cite'));
    });
  });

  updateProgress();
})();
