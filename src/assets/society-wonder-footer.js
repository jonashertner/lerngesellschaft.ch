/* Subtle atmospheric starlight motes and constellation glints for the wonder footer. */
(() => {
  'use strict';

  const footer = document.querySelector('[data-wonder-footer]');
  if (!footer) return;

  const canvas = footer.querySelector('.wf-stars');
  if (!canvas || !canvas.getContext) return;

  const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (reducedQuery.matches) return;

  const darkQuery = window.matchMedia('(prefers-color-scheme: dark)');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let dpr = 1;
  let running = false;
  let visible = false;
  let rafId = 0;
  let isDark = darkQuery.matches;

  const pointer = { x: -9999, y: -9999, active: false };
  const sparks = [];
  const motes = [];

  function seedMotes() {
    motes.length = 0;
    const count = width < 680 ? 18 : 30;
    for (let i = 0; i < count; i++) {
      // Concentrate gently near the central ascending arc while keeping sparse quiet sky stars
      const central = i < count * 0.62;
      const x = central
        ? width * (0.36 + Math.random() * 0.28)
        : width * (0.06 + Math.random() * 0.88);
      const y = central
        ? height * (0.20 + Math.random() * 0.56)
        : height * (0.08 + Math.random() * 0.52);
      motes.push({
        x,
        y,
        central,
        r: 0.75 + Math.random() * 1.25,
        vy: 0.045 + Math.random() * 0.095,
        vx: (Math.random() - 0.5) * 0.055,
        phase: Math.random() * Math.PI * 2,
        speed: 0.008 + Math.random() * 0.012,
        star: i % 5 === 0,
        silver: i % 3 === 0
      });
    }
  }

  function resize() {
    const rect = footer.getBoundingClientRect();
    if (rect.width < 1 || rect.height < 1) return;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width;
    height = rect.height;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    seedMotes();
  }

  function drawFourPointStar(x, y, size, color, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = color;
    ctx.globalAlpha = alpha;
    ctx.beginPath();
    const inner = size * 0.24;
    for (let i = 0; i < 8; i++) {
      const r = i % 2 === 0 ? size : inner;
      const angle = (i * Math.PI) / 4;
      const px = Math.cos(angle) * r;
      const py = Math.sin(angle) * r;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function step() {
    if (!running) return;
    ctx.clearRect(0, 0, width, height);

    const goldRgb = isDark ? '229, 190, 126' : '154, 108, 34';
    const silverRgb = isDark ? '194, 212, 242' : '44, 68, 122';
    const near = [];

    for (let i = 0; i < motes.length; i++) {
      const m = motes[i];
      m.y -= m.vy;
      m.x += m.vx + Math.sin(m.phase * 0.6) * 0.03;
      m.phase += m.speed;

      // Softly recycle ascending motes near upper edge
      const topLimit = height * 0.06;
      if (m.y < topLimit) {
        m.y = m.central ? height * (0.68 + Math.random() * 0.12) : height * (0.50 + Math.random() * 0.16);
        m.x = m.central
          ? width * (0.40 + Math.random() * 0.20)
          : width * (0.06 + Math.random() * 0.88);
      }

      // Fade smoothly at top and bottom boundaries
      const edgeFade = Math.min(
        1,
        Math.max(0, (m.y - topLimit) / (height * 0.12)),
        Math.max(0, (height * 0.84 - m.y) / (height * 0.14))
      );

      let boost = 0;
      if (pointer.active) {
        const dx = m.x - pointer.x;
        const dy = m.y - pointer.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 145) {
          boost = (1 - dist / 145) * 0.45;
          if (near.length < 5) near.push({ x: m.x, y: m.y, dist });
        }
      }

      const breath = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(m.phase));
      const baseAlpha = isDark ? 0.58 : 0.36;
      const alpha = Math.min(0.88, (baseAlpha * breath + boost) * edgeFade);
      if (alpha < 0.02) continue;

      const rgb = m.silver ? silverRgb : goldRgb;
      if (m.star) {
        drawFourPointStar(m.x, m.y, m.r * (2.6 + boost * 1.4), `rgb(${rgb})`, alpha);
      } else {
        ctx.fillStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r + boost * 0.6, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Whisper-fine astronomical constellation lines near resting pointer
    if (pointer.active && near.length > 1) {
      near.sort((a, b) => a.dist - b.dist);
      ctx.lineWidth = 0.65;
      for (let i = 0; i < near.length - 1; i++) {
        for (let j = i + 1; j < Math.min(near.length, i + 3); j++) {
          const d = Math.hypot(near[i].x - near[j].x, near[i].y - near[j].y);
          if (d < 130) {
            const lineAlpha = (1 - d / 130) * (isDark ? 0.22 : 0.14);
            ctx.strokeStyle = `rgba(${goldRgb}, ${lineAlpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(near[i].x, near[i].y);
            ctx.lineTo(near[j].x, near[j].y);
            ctx.stroke();
          }
        }
      }
    }

    // Gentle click-spark Easter egg in open sky
    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i];
      s.x += s.vx;
      s.y += s.vy;
      s.vy -= 0.008;
      s.life -= 0.014;
      if (s.life <= 0) {
        sparks.splice(i, 1);
        continue;
      }
      drawFourPointStar(s.x, s.y, s.size * s.life, `rgb(${goldRgb})`, s.life * (isDark ? 0.72 : 0.52));
    }

    rafId = window.requestAnimationFrame(step);
  }

  function syncLoop() {
    const shouldRun = visible && !document.hidden && !reducedQuery.matches;
    if (shouldRun && !running) {
      running = true;
      rafId = window.requestAnimationFrame(step);
    } else if (!shouldRun && running) {
      running = false;
      window.cancelAnimationFrame(rafId);
    }
  }

  if (finePointer) {
    footer.addEventListener('pointermove', (e) => {
      const rect = footer.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    }, { passive: true });

    footer.addEventListener('pointerleave', () => {
      pointer.active = false;
    }, { passive: true });
  }

  footer.addEventListener('click', (e) => {
    if (e.target.closest('a, button')) return;
    const rect = footer.getBoundingClientRect();
    const cx = e.clientX - rect.left;
    const cy = e.clientY - rect.top;
    for (let i = 0; i < 4; i++) {
      sparks.push({
        x: cx + (Math.random() - 0.5) * 14,
        y: cy + (Math.random() - 0.5) * 10,
        vx: (Math.random() - 0.5) * 0.45,
        vy: -0.25 - Math.random() * 0.35,
        size: 2.8 + Math.random() * 2.2,
        life: 1
      });
    }
  });

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      visible = entries.some((entry) => entry.isIntersecting);
      syncLoop();
    }, { rootMargin: '80px 0px' });
    io.observe(footer);
  } else {
    visible = true;
    syncLoop();
  }

  document.addEventListener('visibilitychange', syncLoop);
  window.addEventListener('resize', resize, { passive: true });
  darkQuery.addEventListener?.('change', (e) => { isDark = e.matches; });
  reducedQuery.addEventListener?.('change', syncLoop);

  resize();
})();
