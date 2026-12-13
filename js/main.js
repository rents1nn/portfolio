// Burger menu
const nav = document.querySelector('.nav');
const burger = document.querySelector('.burger');
if (burger) {
  burger.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    burger.setAttribute('aria-expanded', open);
  });
  nav.querySelectorAll('.nav__links a').forEach(a =>
    a.addEventListener('click', () => nav.classList.remove('is-open')));
}

// "Наверх"
document.querySelectorAll('.scroll-top, .pg--top').forEach(b =>
  b.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' })));

const up = document.querySelector('.scroll-top');
if (up) {
  const toggleUp = () => up.classList.toggle('is-visible', window.scrollY > window.innerHeight * .6);
  window.addEventListener('scroll', toggleUp, { passive: true }); toggleUp();
}

// Appear on scroll
const io = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
}, { threshold: 0.12 }) : null;
document.querySelectorAll('.reveal').forEach(el => io ? io.observe(el) : el.classList.add('is-in'));

// Wrapped card titles: shrink the selection box to the longest line, so no empty space is left on the right
const fitTitles = () => document.querySelectorAll('.card__title').forEach(el => {
  el.style.width = '';
  const r = document.createRange(); r.selectNodeContents(el);
  const rects = [...r.getClientRects()];
  if (!rects.length) return;
  const w = Math.max(...rects.map(x => x.right)) - Math.min(...rects.map(x => x.left));
  const cs = getComputedStyle(el);
  const extra = ['paddingLeft', 'paddingRight', 'borderLeftWidth', 'borderRightWidth'].reduce((s, k) => s + parseFloat(cs[k]), 0);
  el.style.boxSizing = 'border-box';
  el.style.width = Math.ceil(w + extra + 1) + 'px';
});
(document.fonts ? document.fonts.ready : Promise.resolve()).then(fitTitles);
window.addEventListener('resize', fitTitles);
