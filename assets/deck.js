const slides = [...document.querySelectorAll('.slide')];
const $ = (id) => document.getElementById(id);
const menu = $('menu');
let current = 0;

document.documentElement.classList.add('js');

slides.forEach((slide) => {
  const item = document.createElement('li');
  const link = document.createElement('a');
  link.href = `#${slide.id}`;
  link.textContent = slide.dataset.title;
  link.addEventListener('click', () => menu.close());
  item.append(link);
  $('toc').append(item);
});

document.querySelectorAll('.prompt').forEach((box) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'ds-btn ds-btn-outline ds-btn-sm';
  button.textContent = 'Копіювати запит';
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(box.querySelector('p').textContent);
      button.textContent = 'Скопійовано';
    } catch {
      button.textContent = 'Виділіть текст і скопіюйте';
    }
    setTimeout(() => (button.textContent = 'Копіювати запит'), 2000);
  });
  box.append(button);
});

function show(moveFocus = false) {
  const found = slides.findIndex((s) => `#${s.id}` === location.hash);
  current = Math.max(found, 0);
  slides.forEach((s, i) => s.classList.toggle('active', i === current));
  [...$('toc').querySelectorAll('a')].forEach((a, i) =>
    i === current ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  $('counter').textContent = `${current + 1} / ${slides.length}`;
  $('progress').style.width = `${((current + 1) / slides.length) * 100}%`;
  $('prev').disabled = current === 0;
  $('next').disabled = current === slides.length - 1;
  scrollTo(0, 0);
  if (moveFocus) {
    const title = slides[current].querySelector('h1, h2');
    title.tabIndex = -1;
    title.focus({ preventScroll: true });
  }
}

function go(step) {
  const target = slides[current + step];
  if (target) location.hash = target.id;
}

$('prev').addEventListener('click', () => go(-1));
$('next').addEventListener('click', () => go(1));
$('menu-open').addEventListener('click', () => menu.showModal());
addEventListener('hashchange', () => show(true));
addEventListener('keydown', (e) => {
  if (menu.open || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey ||
      e.target.closest('button, a, input, textarea, select, [contenteditable]')) return;
  if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
    e.preventDefault();
    go(e.key === 'ArrowRight' ? 1 : -1);
  }
});

show();
