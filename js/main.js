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
document.querySelectorAll('.to-top, .pg--top').forEach(b =>
  b.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' })));

// Appear on scroll
const io = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
}, { threshold: 0.12 }) : null;
document.querySelectorAll('.reveal').forEach(el => io ? io.observe(el) : el.classList.add('is-in'));

// Feedback form: opens the mail client with the filled-in request
const form = document.querySelector('.form');
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const d = new FormData(form);
    const body = `Имя: ${d.get('name')}\nКонтакт: ${d.get('contact')}\nТип проекта: ${d.get('type') || 'не выбран'}\nЗадача: ${d.get('task')}`;
    window.location.href = 'mailto:ekaterinaparonko@mail.ru?subject=' +
      encodeURIComponent('Заявка с сайта-портфолио') + '&body=' + encodeURIComponent(body);
    form.querySelector('.form__ok').textContent = 'Спасибо! Откроется почта с готовым письмом.';
    form.reset();
  });
}
