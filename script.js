// ---------- header on scroll ----------
const header = document.getElementById('siteHeader');
function handleHeaderScroll(){
  if(!header) return;
  header.classList.toggle('scrolled', window.scrollY > 40);
}
window.addEventListener('scroll', handleHeaderScroll);
handleHeaderScroll();

// ---------- mobile nav ----------
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
if(navToggle && navLinks){
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => navLinks.classList.remove('open'));
  });
}

// ---------- scroll reveal ----------
const revealEls = document.querySelectorAll('.reveal, .reveal-stagger, .img-frame, .ribbon-divider');
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting){
      entry.target.classList.add('in');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
revealEls.forEach(el => io.observe(el));

// ---------- prefers-reduced-motion check ----------
const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------- ambient petal drift (hero only) ----------
const driftHost = document.querySelector('.petal-drift');
if(driftHost && !prefersReduced){
  const colors = ['#cf9a8b', '#e3c384', '#c9a25a'];
  for(let i = 0; i < 16; i++){
    const s = document.createElement('span');
    s.style.left = Math.random() * 100 + '%';
    s.style.background = colors[i % colors.length];
    s.style.animationDuration = (14 + Math.random() * 14) + 's';
    s.style.animationDelay = (Math.random() * 14) + 's';
    s.style.opacity = 0.15 + Math.random() * 0.25;
    driftHost.appendChild(s);
  }
}

// ---------- animated stat counters ----------
const statEls = document.querySelectorAll('.stat-num[data-count]');
if(statEls.length){
  const countIO = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(!entry.isIntersecting) return;
      countIO.unobserve(entry.target);
      const target = parseFloat(entry.target.dataset.count);
      const suffix = entry.target.dataset.suffix || '';
      const decimals = entry.target.dataset.count.includes('.') ? 1 : 0;
      const duration = 1400;
      const start = performance.now();
      if(prefersReduced){
        entry.target.textContent = target.toFixed(decimals) + suffix;
        return;
      }
      function tick(now){
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        const val = target * eased;
        entry.target.textContent = val.toFixed(decimals) + suffix;
        if(p < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
  }, { threshold: 0.5 });
  statEls.forEach(el => countIO.observe(el));
}

// ---------- subtle parallax on page banners ----------
const banners = document.querySelectorAll('.page-banner, .hero');
if(banners.length && !prefersReduced){
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    banners.forEach(b => {
      if(y < window.innerHeight * 1.2){
        b.style.backgroundPositionY = (y * 0.25) + 'px';
      }
    });
  }, { passive: true });
}

// ---------- shop filters ----------
const filterBtns = document.querySelectorAll('.filter-btn');
const productCards = document.querySelectorAll('.product-card');
if(filterBtns.length && productCards.length){
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.filter;
      productCards.forEach(card => {
        const show = cat === 'all' || card.dataset.category === cat;
        card.style.display = show ? '' : 'none';
      });
    });
  });
}

// ---------- order form mock submit ----------
const orderForm = document.getElementById('orderForm');
if(orderForm){
  orderForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = orderForm.querySelector('button[type="submit"]');
    btn.textContent = 'Request sent — we\'ll confirm shortly ✦';
    btn.disabled = true;
  });
}
