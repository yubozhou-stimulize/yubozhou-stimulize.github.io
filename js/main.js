// ===================================
//  Academic Website — main.js
// ===================================

// --- Navbar: add shadow on scroll ---
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 10);
});

// --- Mobile nav toggle ---
const navToggle = document.getElementById('navToggle');
const navLinks  = document.querySelector('.nav-links');
navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// Close mobile nav when a link is clicked
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// --- Active nav link on scroll ---
const sections = document.querySelectorAll('section[id]');
const links    = document.querySelectorAll('.nav-links a');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      links.forEach(l => l.classList.remove('active'));
      const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
      if (active) active.classList.add('active');
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });

sections.forEach(s => observer.observe(s));

// --- News ticker ---
(function () {
  const items   = document.querySelectorAll('.news-ticker-item');
  const counter = document.getElementById('tickerCounter');
  const prevBtn = document.getElementById('tickerPrev');
  const nextBtn = document.getElementById('tickerNext');
  if (!items.length) return;

  let current = 0;
  let timer;

  function show(index) {
    items[current].classList.remove('active');
    current = (index + items.length) % items.length;
    items[current].classList.add('active');
    counter.textContent = `${current + 1} / ${items.length}`;
  }

  function startAuto() {
    timer = setInterval(() => show(current + 1), 4500);
  }
  function resetAuto() { clearInterval(timer); startAuto(); }

  items[0].classList.add('active');
  startAuto();

  nextBtn.addEventListener('click', () => { show(current + 1); resetAuto(); });
  prevBtn.addEventListener('click', () => { show(current - 1); resetAuto(); });
})();

// --- Toggle abstract visibility ---
function toggleAbstract(id, btn) {
  const el = document.getElementById(id);
  const isOpen = el.classList.toggle('open');
  btn.innerHTML = isOpen ? 'Abstract &#9650;' : 'Abstract &#9660;';
}
