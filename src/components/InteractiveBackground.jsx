import { useEffect, useRef, useCallback } from 'react';

// ─── Shared state ───────────────────────────────────────────────────────────
let mouseX = window.innerWidth / 2;
let mouseY = window.innerHeight / 2;

window.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
});

window.addEventListener('touchmove', (e) => {
  if (e.touches.length > 0) { mouseX = e.touches[0].clientX; mouseY = e.touches[0].clientY; }
}, { passive: true });

window.addEventListener('touchstart', (e) => {
  if (e.touches.length > 0) { mouseX = e.touches[0].clientX; mouseY = e.touches[0].clientY; }
}, { passive: true });

// ─── EFFECT 1: Starfield ────────────────────────────────────────────────────
function createStarfield(canvas, ctx) {
  const stars = Array.from({ length: 220 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 1.6 + 0.2,
    speed: Math.random() * 0.3 + 0.05,
    opacity: Math.random() * 0.7 + 0.2,
    twinkle: Math.random() * Math.PI * 2,
  }));

  return (progress) => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const t = performance.now() * 0.001;

    // Mouse-reactive nebula glow
    const nx = mouseX / canvas.width;
    const ny = mouseY / canvas.height;
    const grad = ctx.createRadialGradient(
      mouseX, mouseY, 0,
      mouseX, mouseY, 350
    );
    grad.addColorStop(0, `rgba(123,110,246,${0.07 * (1 - progress)})`);
    grad.addColorStop(0.5, `rgba(192,132,252,${0.03 * (1 - progress)})`);
    grad.addColorStop(1, 'transparent');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    stars.forEach(s => {
      // Drift toward mouse slightly
      const dx = mouseX - s.x;
      const dy = mouseY - s.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 180) {
        s.x += (dx / dist) * 0.4;
        s.y += (dy / dist) * 0.4;
      }

      s.y += s.speed;
      s.twinkle += 0.03;
      if (s.y > canvas.height) { s.y = 0; s.x = Math.random() * canvas.width; }

      const alpha = s.opacity * (0.6 + 0.4 * Math.sin(s.twinkle)) * (1 - progress);
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(200,190,255,${alpha})`;
      ctx.fill();
    });
  };
}

// ─── EFFECT 2: Geometric shapes ─────────────────────────────────────────────
function createGeometric(canvas, ctx) {
  const shapes = Array.from({ length: 18 }, (_, i) => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    size: Math.random() * 80 + 30,
    rotation: Math.random() * Math.PI * 2,
    rotSpeed: (Math.random() - 0.5) * 0.008,
    vx: (Math.random() - 0.5) * 0.4,
    vy: (Math.random() - 0.5) * 0.4,
    type: i % 3, // 0=triangle, 1=square, 2=hexagon
    hue: [246, 280, 220][i % 3],
  }));

  const drawPoly = (x, y, r, sides, rot) => {
    ctx.beginPath();
    for (let i = 0; i < sides; i++) {
      const angle = rot + (i / sides) * Math.PI * 2;
      const px = x + r * Math.cos(angle);
      const py = y + r * Math.sin(angle);
      i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
    }
    ctx.closePath();
  };

  return (progress, alpha) => {
    const t = performance.now() * 0.001;

    shapes.forEach(s => {
      // Mouse repulsion
      const dx = s.x - mouseX;
      const dy = s.y - mouseY;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 160) {
        s.vx += (dx / dist) * 0.5;
        s.vy += (dy / dist) * 0.5;
      }

      s.vx *= 0.98;
      s.vy *= 0.98;
      s.x += s.vx;
      s.y += s.vy;
      s.rotation += s.rotSpeed;

      if (s.x < -100) s.x = canvas.width + 100;
      if (s.x > canvas.width + 100) s.x = -100;
      if (s.y < -100) s.y = canvas.height + 100;
      if (s.y > canvas.height + 100) s.y = -100;

      const sides = [3, 4, 6][s.type];
      drawPoly(s.x, s.y, s.size, sides, s.rotation);
      ctx.strokeStyle = `hsla(${s.hue}, 80%, 70%, ${alpha * 0.25})`;
      ctx.lineWidth = 1;
      ctx.stroke();

      // Inner glow version
      drawPoly(s.x, s.y, s.size * 0.6, sides, s.rotation + 0.3);
      ctx.strokeStyle = `hsla(${s.hue}, 90%, 75%, ${alpha * 0.12})`;
      ctx.lineWidth = 0.5;
      ctx.stroke();
    });
  };
}

// ─── EFFECT 3: Light streaks ─────────────────────────────────────────────────
function createStreaks(canvas, ctx) {
  const streaks = Array.from({ length: 60 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    len: Math.random() * 120 + 40,
    speed: Math.random() * 3 + 1,
    angle: Math.random() * Math.PI * 2,
    hue: Math.random() > 0.5 ? 246 : 300,
    width: Math.random() * 1.5 + 0.3,
    opacity: Math.random() * 0.5 + 0.1,
  }));

  return (progress, alpha) => {
    streaks.forEach(s => {
      // Bend toward mouse
      const tdx = mouseX - s.x;
      const tdy = mouseY - s.y;
      const targetAngle = Math.atan2(tdy, tdx);
      const angleDiff = targetAngle - s.angle;
      const dist = Math.sqrt(tdx * tdx + tdy * tdy);
      if (dist < 300) {
        s.angle += Math.sin(angleDiff) * 0.04;
      }

      s.x += Math.cos(s.angle) * s.speed;
      s.y += Math.sin(s.angle) * s.speed;

      if (s.x < 0 || s.x > canvas.width || s.y < 0 || s.y > canvas.height) {
        s.x = Math.random() * canvas.width;
        s.y = Math.random() * canvas.height;
        s.angle = Math.random() * Math.PI * 2;
      }

      const tailX = s.x - Math.cos(s.angle) * s.len;
      const tailY = s.y - Math.sin(s.angle) * s.len;

      const grad = ctx.createLinearGradient(tailX, tailY, s.x, s.y);
      grad.addColorStop(0, `hsla(${s.hue}, 90%, 70%, 0)`);
      grad.addColorStop(1, `hsla(${s.hue}, 90%, 70%, ${s.opacity * alpha})`);

      ctx.beginPath();
      ctx.moveTo(tailX, tailY);
      ctx.lineTo(s.x, s.y);
      ctx.strokeStyle = grad;
      ctx.lineWidth = s.width;
      ctx.stroke();
    });
  };
}

// ─── EFFECT 4: Warp mesh ─────────────────────────────────────────────────────
function createMesh(canvas, ctx) {
  const cols = 18;
  const rows = 12;
  const points = [];

  for (let r = 0; r <= rows; r++) {
    for (let c = 0; c <= cols; c++) {
      points.push({
        bx: (c / cols) * canvas.width,
        by: (r / rows) * canvas.height,
        ox: 0, oy: 0,
        phase: Math.random() * Math.PI * 2,
      });
    }
  }

  return (progress, alpha) => {
    const t = performance.now() * 0.001;
    const mx = mouseX / canvas.width;
    const my = mouseY / canvas.height;

    // Animate points
    points.forEach(p => {
      const nx = p.bx / canvas.width;
      const ny = p.by / canvas.height;
      const dist = Math.sqrt((nx - mx) ** 2 + (ny - my) ** 2);
      const pull = Math.max(0, 1 - dist * 2.5);

      p.ox = Math.sin(t * 0.8 + p.phase) * 18 + (mx - nx) * pull * 60;
      p.oy = Math.cos(t * 0.6 + p.phase) * 18 + (my - ny) * pull * 60;
    });

    const getP = (r, c) => points[r * (cols + 1) + c];

    // Draw horizontal lines
    for (let r = 0; r <= rows; r++) {
      ctx.beginPath();
      for (let c = 0; c <= cols; c++) {
        const p = getP(r, c);
        const x = p.bx + p.ox;
        const y = p.by + p.oy;
        c === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      ctx.strokeStyle = `rgba(123,110,246,${alpha * 0.18})`;
      ctx.lineWidth = 0.5;
      ctx.stroke();
    }

    // Draw vertical lines
    for (let c = 0; c <= cols; c++) {
      ctx.beginPath();
      for (let r = 0; r <= rows; r++) {
        const p = getP(r, c);
        const x = p.bx + p.ox;
        const y = p.by + p.oy;
        r === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      ctx.strokeStyle = `rgba(192,132,252,${alpha * 0.12})`;
      ctx.lineWidth = 0.5;
      ctx.stroke();
    }

    // Bright nodes at intersections near mouse
    points.forEach(p => {
      const x = p.bx + p.ox;
      const y = p.by + p.oy;
      const dx = x - mouseX;
      const dy = y - mouseY;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 120) {
        const glow = (1 - dist / 120) * alpha;
        ctx.beginPath();
        ctx.arc(x, y, 2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(200,190,255,${glow * 0.8})`;
        ctx.fill();
      }
    });
  };
}

// ─── EFFECT 5: Plasma ────────────────────────────────────────────────────────
function createPlasma(canvas, ctx) {
  const offscreen = document.createElement('canvas');
  offscreen.width = 120;
  offscreen.height = 80;
  const octx = offscreen.getContext('2d');

  return (progress, alpha) => {
    const t = performance.now() * 0.001;
    const mx = mouseX / canvas.width;
    const my = mouseY / canvas.height;
    const img = octx.createImageData(offscreen.width, offscreen.height);

    for (let y = 0; y < offscreen.height; y++) {
      for (let x = 0; x < offscreen.width; x++) {
        const nx = x / offscreen.width;
        const ny = y / offscreen.height;

        const v1 = Math.sin(nx * 8 + t);
        const v2 = Math.sin(ny * 6 + t * 0.8);
        const v3 = Math.sin((nx + ny) * 5 + t * 1.2);
        const v4 = Math.sin(Math.sqrt((nx - mx) ** 2 + (ny - my) ** 2) * 12 - t * 2);
        const v = (v1 + v2 + v3 + v4) / 4;

        const hue = (v * 60 + 260) % 360;
        const [r, g, b] = hslToRgb(hue / 360, 0.7, 0.5 + v * 0.15);

        const i = (y * offscreen.width + x) * 4;
        img.data[i] = r;
        img.data[i + 1] = g;
        img.data[i + 2] = b;
        img.data[i + 3] = Math.round(alpha * 60);
      }
    }

    octx.putImageData(img, 0, 0);
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(offscreen, 0, 0, canvas.width, canvas.height);

    // Mouse glow on top
    const grad = ctx.createRadialGradient(mouseX, mouseY, 0, mouseX, mouseY, 200);
    grad.addColorStop(0, `rgba(192,132,252,${alpha * 0.15})`);
    grad.addColorStop(1, 'transparent');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  };
}

function hslToRgb(h, s, l) {
  let r, g, b;
  if (s === 0) { r = g = b = l; }
  else {
    const hue2rgb = (p, q, t) => {
      if (t < 0) t += 1; if (t > 1) t -= 1;
      if (t < 1/6) return p + (q - p) * 6 * t;
      if (t < 1/2) return q;
      if (t < 2/3) return p + (q - p) * (2/3 - t) * 6;
      return p;
    };
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;
    r = hue2rgb(p, q, h + 1/3);
    g = hue2rgb(p, q, h);
    b = hue2rgb(p, q, h - 1/3);
  }
  return [Math.round(r * 255), Math.round(g * 255), Math.round(b * 255)];
}

// ─── Main component ──────────────────────────────────────────────────────────
export default function InteractiveBackground() {
  const canvasRef = useRef(null);
  const effectsRef = useRef(null);
  const rafRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Init all effects
    effectsRef.current = {
      starfield: createStarfield(canvas, ctx),
      geometric: createGeometric(canvas, ctx),
      streaks: createStreaks(canvas, ctx),
      mesh: createMesh(canvas, ctx),
      plasma: createPlasma(canvas, ctx),
    };

    // Only starfield + plasma at the very end
    const sections = [
      { effect: 'starfield', start: 0,    peak: 0.05, end: 0.88 },
      { effect: 'plasma',    start: 0.82, peak: 0.92, end: 1.0  },
    ];

    const getAlpha = (section, progress) => {
      if (progress < section.start || progress > section.end) return 0;
      if (progress < section.peak) {
        return (progress - section.start) / (section.peak - section.start);
      }
      return 1 - (progress - section.peak) / (section.end - section.peak);
    };

    const draw = () => {
      const scrollProgress = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight);
      const e = effectsRef.current;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw each effect with its alpha
      sections.forEach(s => {
        const alpha = Math.max(0, Math.min(1, getAlpha(s, scrollProgress)));
        if (alpha > 0.01) {
          ctx.save();
          ctx.globalAlpha = alpha;
          if (s.effect === 'starfield') e.starfield(scrollProgress);
          else if (s.effect === 'geometric') e.geometric(scrollProgress, 1);
          else if (s.effect === 'streaks') e.streaks(scrollProgress, 1);
          else if (s.effect === 'mesh') e.mesh(scrollProgress, 1);
          else if (s.effect === 'plasma') e.plasma(scrollProgress, 1);
          ctx.restore();
        }
      });

      rafRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0, left: 0,
        width: '100vw',
        height: '100vh',
        zIndex: 0,
        pointerEvents: 'none',
      }}
    />
  );
}
