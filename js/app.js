/* ============================================================
   PORTFOLIO – Technical Product Designer
   main.js
   ============================================================ */

/* JS ist geladen — Animationen aktivieren */
document.body.classList.add('js-ready');

/* ── COPY EMAIL ─────────────────────────────────────────── */
const copyBtn     = document.getElementById('copy-email');
const copyConfirm = document.getElementById('copy-confirm');

if (copyBtn) {
  copyBtn.addEventListener('click', () => {
    navigator.clipboard.writeText('deine@email.de').then(() => {
      copyConfirm.style.opacity = '1';
      setTimeout(() => copyConfirm.style.opacity = '0', 2500);
    });
  });
}

/* ── THEME TOGGLE ───────────────────────────────────────── */
const themeBtn  = document.getElementById('theme-toggle');
const iconMoon  = document.getElementById('icon-moon');
const iconSun   = document.getElementById('icon-sun');

const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'light') {
  document.body.classList.add('light');
  iconMoon.style.display = 'none';
  iconSun.style.display  = 'block';
}

themeBtn.addEventListener('click', () => {
  document.body.classList.toggle('light');
  const isLight = document.body.classList.contains('light');
  iconMoon.style.display = isLight ? 'none'  : 'block';
  iconSun.style.display  = isLight ? 'block' : 'none';
  localStorage.setItem('theme', isLight ? 'light' : 'dark');
  initParticles();
});
function toggleImpressum(show) {
  const imp  = document.getElementById('impressum');
  const main = document.querySelectorAll('nav, .hero, .ticker, .about, .work, .process, .contact');

  if (show) {
    imp.style.display = 'block';
    main.forEach(el => el.style.display = 'none');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } else {
    imp.style.display = 'none';
    main.forEach(el => el.style.display = '');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

/* ── CUSTOM CURSOR (nur Desktop) ────────────────────────── */
if (window.matchMedia('(pointer: fine)').matches) {
  const cur  = document.getElementById('cur');
  const ring = document.getElementById('cur-r');
  let mx = 0, my = 0, rx = 0, ry = 0;

  document.addEventListener('mousemove', e => {
    mx = e.clientX;
    my = e.clientY;
    cur.style.left = mx + 'px';
    cur.style.top  = my + 'px';
  });

  (function loopRing() {
    rx += (mx - rx) * 0.13;
    ry += (my - ry) * 0.13;
    ring.style.left = rx + 'px';
    ring.style.top  = ry + 'px';
    requestAnimationFrame(loopRing);
  })();

  document.querySelectorAll('a, button, .card, .chip, .step, .sf-btn, #scroll-top').forEach(el => {
    el.addEventListener('mouseenter', () => { cur.classList.add('big');  ring.classList.add('big'); });
    el.addEventListener('mouseleave', () => { cur.classList.remove('big'); ring.classList.remove('big'); });
  });
}

/* ── SCROLL PROGRESS + SCROLL TO TOP ────────────────────── */
const prog    = document.getElementById('progress');
const scrollBtn = document.getElementById('scroll-top');

window.addEventListener('scroll', () => {
  const pct = window.scrollY / (document.body.scrollHeight - window.innerHeight) * 100;
  prog.style.width = pct + '%';

  if (window.scrollY > 400) {
    scrollBtn.classList.add('visible');
  } else {
    scrollBtn.classList.remove('visible');
  }
});

scrollBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ── PARTICLE CANVAS ────────────────────────────────────── */
const canvas = document.getElementById('heroCanvas');
const ctx    = canvas.getContext('2d');
let W, H, particles = [];

function resizeCanvas() {
  W = canvas.width  = canvas.offsetWidth;
  H = canvas.height = canvas.offsetHeight;
}

/* Warten bis Layout fertig ist */
window.addEventListener('load', () => {
  resizeCanvas();
  initParticles();
  animateCanvas();
});
window.addEventListener('resize', () => { resizeCanvas(); initParticles(); });

const COLORS = [
  'rgba(192, 90,  42,',
  'rgba(107, 155, 110,',
  'rgba(184, 135, 58,',
  'rgba(242, 235, 224,',
];

function getColors() {
  return document.body.classList.contains('light')
    ? ['rgba(255,255,255,', 'rgba(255,240,230,', 'rgba(240,255,240,', 'rgba(255,255,255,']
    : ['rgba(192,90,42,', 'rgba(107,155,110,', 'rgba(184,135,58,', 'rgba(242,235,224,'];
}

class Particle {
  constructor() { this.reset(true); }

  reset(init) {
    this.x          = Math.random() * W;
    this.y          = init ? Math.random() * H : H + 10;
    this.r          = Math.random() * 2 + 0.5;
    this.vx         = (Math.random() - 0.5) * 0.4;
    this.vy         = -(Math.random() * 0.6 + 0.2);
    this.alpha      = Math.random() * 0.6 + 0.1;
    this.color      = getColors()[Math.floor(Math.random() * 4)];
    this.pulse      = Math.random() * Math.PI * 2;
    this.pulseSpeed = Math.random() * 0.02 + 0.005;
  }

  update() {
    this.x     += this.vx;
    this.y     += this.vy;
    this.pulse += this.pulseSpeed;
    if (this.y < -10 || this.x < -10 || this.x > W + 10) this.reset(false);
  }

  draw() {
    const a = this.alpha * (0.7 + 0.3 * Math.sin(this.pulse));
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
    ctx.fillStyle = this.color + a + ')';
    ctx.fill();
  }
}

class FloatingShape {
  constructor() { this.reset(); }

  reset() {
    this.x     = Math.random() * W;
    this.y     = Math.random() * H;
    this.size  = Math.random() * 60 + 20;
    this.vx    = (Math.random() - 0.5) * 0.2;
    this.vy    = (Math.random() - 0.5) * 0.15;
    this.rot   = Math.random() * Math.PI * 2;
    this.vrot  = (Math.random() - 0.5) * 0.003;
    this.alpha = document.body.classList.contains('light')
      ? Math.random() * 0.35 + 0.2
      : Math.random() * 0.12 + 0.03;
    this.type  = Math.floor(Math.random() * 3);
    this.color = getColors()[Math.floor(Math.random() * 4)];
  }

  update() {
    this.x   += this.vx;
    this.y   += this.vy;
    this.rot += this.vrot;
    if (this.x < -100 || this.x > W + 100 || this.y < -100 || this.y > H + 100) this.reset();
  }

  draw() {
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate(this.rot);
    ctx.strokeStyle = this.color + this.alpha + ')';
    ctx.lineWidth   = 1.8;
    ctx.beginPath();

    const s = this.size / 2;
    if (this.type === 0) {
      ctx.rect(-s, -s, this.size, this.size);
    } else if (this.type === 1) {
      ctx.arc(0, 0, s, 0, Math.PI * 2);
    } else {
      ctx.moveTo(0, -s);
      ctx.lineTo(s, s);
      ctx.lineTo(-s, s);
      ctx.closePath();
    }

    ctx.stroke();
    ctx.restore();
  }
}

function initParticles() {
  particles = [];
  const n = Math.floor(W * H / 6000);
  for (let i = 0; i < n; i++) particles.push(new Particle());
  for (let i = 0; i < 8; i++) particles.push(new FloatingShape());
}
initParticles();

function drawConnections() {
  const pts = particles.filter(p => p instanceof Particle);
  for (let i = 0; i < pts.length; i++) {
    for (let j = i + 1; j < pts.length; j++) {
      const dx = pts[i].x - pts[j].x;
      const dy = pts[i].y - pts[j].y;
      const d  = Math.sqrt(dx * dx + dy * dy);
      if (d < 80) {
        ctx.beginPath();
        ctx.moveTo(pts[i].x, pts[i].y);
        ctx.lineTo(pts[j].x, pts[j].y);
        ctx.strokeStyle = `rgba(192, 90, 42, ${(1 - d / 80) * 0.08})`;
        ctx.lineWidth   = 0.4;
        ctx.stroke();
      }
    }
  }
}

function animateCanvas() {
  ctx.clearRect(0, 0, W, H);
  drawConnections();
  particles.forEach(p => { p.update(); p.draw(); });
  requestAnimationFrame(animateCanvas);
}

/* ── STATS COUNT-UP ─────────────────────────────────────── */
const statNums = document.querySelectorAll('.stat-num');

if (statNums.length) {
  const countObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el     = e.target;
      const target = parseInt(el.dataset.target);
      const dur    = 1200;
      const step   = dur / target;
      let current  = 0;
      const timer  = setInterval(() => {
        current++;
        el.textContent = current;
        if (current >= target) clearInterval(timer);
      }, step);
      countObs.unobserve(el);
    });
  }, { threshold: 0.5 });

  statNums.forEach(el => countObs.observe(el));
}
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      revealObs.unobserve(e.target);
    }
  });
}, { threshold: 0.08, rootMargin: '0px 0px -60px 0px' });

document.querySelectorAll('.section-wrap, .stagger').forEach(el => revealObs.observe(el));

/* ── NAV SMOOTH SCROLL WITH VEIL TRANSITION ─────────────── */
const veil = document.getElementById('page-veil');

document.querySelectorAll('nav .nav-links a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(a.getAttribute('href'));
    if (!target) return;
    target.scrollIntoView({ behavior: 'smooth' });
  });
});

/* ── SKILL FILTER ───────────────────────────────────────── */
const filterBtns = document.querySelectorAll('.sf-btn');
const chips      = document.querySelectorAll('.chip');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => {
      b.classList.remove('active', 'active-t', 'active-g', 'active-b', 'active-p');
      b.setAttribute('aria-pressed', 'false');
    });

    const f = btn.dataset.filter;
    if      (f === 'design')   btn.classList.add('active-t');
    else if (f === 'tech')     btn.classList.add('active-g');
    else if (f === 'business') btn.classList.add('active-b');
    else if (f === 'ai')       btn.classList.add('active-p');
    else                       btn.classList.add('active');
    btn.setAttribute('aria-pressed', 'true');

    chips.forEach(chip => {
      const cat = chip.dataset.cat;
      if (f === 'all' || cat === f) {
        chip.classList.remove('dimmed');
        chip.classList.add('highlighted');
        setTimeout(() => chip.classList.remove('highlighted'), 600);
      } else {
        chip.classList.add('dimmed');
        chip.classList.remove('highlighted');
      }
    });  });
});
