// ===== WELCOME PARTICLES =====
const pContainer = document.getElementById('welcomeParticles');
for (let i = 0; i < 30; i++) {
  const p = document.createElement('div');
  p.className = 'wp';
  p.style.cssText = `
    left: ${Math.random()*100}%;
    --dur: ${2 + Math.random()*3}s;
    --delay: ${Math.random()*2}s;
    background: ${Math.random() > 0.5 ? '#c36eff' : '#00d4ff'};
    width: ${3 + Math.random()*5}px;
    height: ${3 + Math.random()*5}px;
  `;
  pContainer.appendChild(p);
}

// ===== CUSTOM CURSOR =====
const cursor = document.getElementById('cursor');
const cursorDot = document.getElementById('cursorDot');
let mx = 0, my = 0;
document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  cursorDot.style.left = mx + 'px';
  cursorDot.style.top = my + 'px';
});
function animateCursor() {
  cursor.style.left = (mx - 10) + 'px';
  cursor.style.top = (my - 10) + 'px';
  requestAnimationFrame(animateCursor);
}
animateCursor();

document.querySelectorAll('a, button, .project-card, .skill-item').forEach(el => {
  el.addEventListener('mouseenter', () => cursor.style.transform = 'scale(2)');
  el.addEventListener('mouseleave', () => cursor.style.transform = 'scale(1)');
});

// ===== SCROLL REVEAL =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) e.target.classList.add('visible');
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// ===== SKILL BARS ON SCROLL =====
const skillObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('.skill-bar-fill').forEach(bar => {
        bar.style.width = bar.dataset.pct + '%';
      });
    }
  });
}, { threshold: 0.3 });

const skillSection = document.getElementById('skill');
if (skillSection) skillObs.observe(skillSection);

// ===== SCROLL TO TOP BUTTON =====
window.addEventListener('scroll', () => {
  const scrollBtn = document.getElementById('scrollTop');
  scrollBtn.classList.toggle('visible', window.scrollY > 400);
});

// ===== ACTIVE NAV =====
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');
const navObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      navLinks.forEach(a => {
        a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id);
      });
    }
  });
}, { threshold: 0.5 });
sections.forEach(s => navObs.observe(s));

// ===== TILT EFFECT ON PROJECT CARDS =====
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    card.style.transform = `translateY(-6px) scale(1.02) rotateY(${x*10}deg) rotateX(${-y*10}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

// ===== CONTACT SUBMIT =====
document.querySelector('.contact-submit').addEventListener('click', function() {
  const btn = this;
  btn.textContent = '✅ Message Sent!';
  btn.style.background = 'linear-gradient(135deg, #2ecc71, #27ae60)';
  setTimeout(() => {
    btn.textContent = 'Send Message';
    btn.style.background = '';
  }, 3000);
});

// ===== NAVBAR SCROLL EFFECT =====
window.addEventListener('scroll', () => {
  const nav = document.querySelector('nav');
  nav.style.background = window.scrollY > 50
    ? 'rgba(10,10,18,0.97)'
    : 'rgba(10,10,18,0.85)';
});