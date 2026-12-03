/*
 * Lerngesellschaft: Homepage UI, Word Dissolve, Live Telemetry & Peek Cards
 */
(() => {
  'use strict';

  const lang = document.documentElement.lang === 'en' ? 'en' : 'de';
  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let world = null;

  const LABELS = lang === 'en'
    ? { pause: 'Pause', play: 'Play', inFlight: 'In flight' }
    : { pause: 'Pausieren', play: 'Starten', inFlight: 'Im Flug' };

  function applyWordReveal() {
    if (reducedMotionQuery.matches) {
      document.body.classList.remove('anim');
      return;
    }
    let wordIndex = 0;
    const step = 0.032;

    function wrapTextNodes(el) {
      const nodes = Array.from(el.childNodes);
      for (const node of nodes) {
        if (node.nodeType === Node.TEXT_NODE) {
          const parts = node.textContent.split(/(\s+)/);
          const frag = document.createDocumentFragment();
          for (const part of parts) {
            if (!part) continue;
            if (/^\s+$/.test(part)) {
              frag.appendChild(document.createTextNode(part));
            } else {
              const span = document.createElement('span');
              span.className = 'word';
              span.textContent = part;
              span.style.setProperty('--d', `${(wordIndex * step).toFixed(3)}s`);
              wordIndex++;
              frag.appendChild(span);
            }
          }
          node.parentNode.replaceChild(frag, node);
        } else if (node.nodeType === Node.ELEMENT_NODE) {
          wrapTextNodes(node);
        }
      }
    }

    document.querySelectorAll('[data-reveal]').forEach((el) => wrapTextNodes(el));
    const blockBase = Math.min(0.56, wordIndex * step + 0.04);
    document.querySelectorAll('[data-reveal-block]').forEach((el, idx) => {
      el.style.setProperty('--bd', `${(blockBase + idx * 0.08).toFixed(3)}s`);
    });
  }

  // Frosted editorial .peek preview card
  const peekEl = document.getElementById('peek');
  const peekHostEl = document.getElementById('peek-host');
  const peekTextEl = document.getElementById('peek-text');
  const coarsePointer = window.matchMedia('(hover: none), (pointer: coarse)');
  let activePeekLink = null;
  let hideTimer = 0;

  function positionPeek(anchor) {
    const r = anchor.getBoundingClientRect();
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const cardW = peekEl.offsetWidth || 300;
    const cardH = peekEl.offsetHeight || 96;

    let left;
    let top;
    if (vw >= 1140) {
      left = Math.min(vw - cardW - 24, r.right + 22);
      top = Math.max(24, Math.min(vh - cardH - 56, r.top + r.height * 0.5 - cardH * 0.5));
    } else {
      left = Math.max(16, Math.min(vw - cardW - 16, r.left));
      top = r.bottom + 10;
      if (top + cardH > vh - 20) top = Math.max(16, r.top - cardH - 10);
    }

    peekEl.style.left = `${Math.round(left)}px`;
    peekEl.style.top = `${Math.round(top)}px`;
  }

  function showPeek(link) {
    if (!peekEl || coarsePointer.matches) return;
    clearTimeout(hideTimer);
    const host = link.getAttribute('data-host');
    const text = link.getAttribute('data-peek');
    if (!host || !text) return;
    activePeekLink = link;
    peekHostEl.textContent = host;
    peekTextEl.textContent = text;
    peekEl.setAttribute('aria-hidden', 'false');
    positionPeek(link);
    requestAnimationFrame(() => {
      if (activePeekLink === link) peekEl.classList.add('is-visible');
    });
  }

  function hidePeek() {
    if (!peekEl) return;
    clearTimeout(hideTimer);
    hideTimer = setTimeout(() => {
      activePeekLink = null;
      peekEl.classList.remove('is-visible');
      peekEl.setAttribute('aria-hidden', 'true');
    }, 65);
  }

  // Live astronomical coordinate telemetry
  const telemetryEl = document.getElementById('telemetry');
  const coordsEl = document.getElementById('telemetry-coords');
  const placeEl = document.getElementById('telemetry-place');

  function formatCoord(lat, lon) {
    const ns = lat >= 0 ? 'N' : 'S';
    const ew = lon >= 0 ? 'E' : 'W';
    return `${Math.abs(lat).toFixed(1)}\u00b0 ${ns} \u00b7 ${Math.abs(lon).toFixed(1)}\u00b0 ${ew}`;
  }

  function renderTelemetry(info) {
    if (!info || !coordsEl || !placeEl) return;
    coordsEl.textContent = formatCoord(info.lat, info.lon);
    if (info.state === 'PERCHED') {
      placeEl.textContent = (lang === 'en' ? info.placeEn : info.placeDe) || '';
    } else {
      placeEl.textContent = LABELS.inFlight;
    }
  }

  // Motion toggle & Spacebar shortcut
  const motionToggle = document.getElementById('motion-toggle');
  const motionLabel = motionToggle ? motionToggle.querySelector('.motion-label') : null;

  function updateMotionUI() {
    if (!motionToggle || !motionLabel) return;
    const paused = world ? world.isPaused() : false;
    motionToggle.hidden = false;
    motionToggle.setAttribute('aria-pressed', paused ? 'true' : 'false');
    motionToggle.setAttribute('data-state', paused ? 'paused' : 'playing');
    motionLabel.textContent = paused ? LABELS.play : LABELS.pause;
    if (telemetryEl) telemetryEl.classList.toggle('is-paused', paused);
  }

  function toggleMotion() {
    if (!world) return;
    if (world.isPaused()) world.resume();
    else world.pause();
    updateMotionUI();
  }

  function boot() {
    applyWordReveal();

    document.querySelectorAll('a[data-peek]').forEach((link) => {
      link.addEventListener('pointerenter', () => showPeek(link));
      link.addEventListener('pointerleave', hidePeek);
      link.addEventListener('focus', () => showPeek(link));
      link.addEventListener('blur', hidePeek);
    });

    if (motionToggle) {
      motionToggle.addEventListener('click', toggleMotion);
    }

    window.addEventListener('keydown', (e) => {
      if (e.code === 'Space' && !e.metaKey && !e.ctrlKey && !e.altKey) {
        const tag = document.activeElement ? document.activeElement.tagName : '';
        if (tag !== 'A' && tag !== 'BUTTON' && tag !== 'INPUT' && tag !== 'TEXTAREA') {
          e.preventDefault();
          toggleMotion();
        }
      }
    });

    const canvas = document.getElementById('world-canvas');
    const stage = document.getElementById('world-stage');
    if (canvas && stage && typeof window.createButterflyWorld === 'function') {
      world = window.createButterflyWorld(canvas, stage, {
        onTelemetry: renderTelemetry,
      });
      world.start(reducedMotionQuery.matches);
      updateMotionUI();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
