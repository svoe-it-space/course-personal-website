const deck = document.getElementById('deck');
const lessons = [...deck.querySelectorAll('.slide')];
const $ = (id) => document.getElementById(id);
const menu = $('menu');
let slides = [];
let current = 0;
let resizeFrame;
let tocPages = [];
let tocPage = 0;

document.documentElement.classList.add('js');

lessons.forEach((lesson) => {
  const item = document.createElement('li');
  const link = document.createElement('a');
  link.href = `#${lesson.id}`;
  link.textContent = lesson.dataset.title;
  link.addEventListener('click', () => menu.close());
  item.append(link);
  $('toc').append(item);
});

// Add copy controls before measuring so every prompt has space for its button.
lessons.forEach((lesson) => lesson.querySelectorAll('.prompt').forEach((box) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'ds-btn ds-btn-outline ds-btn-sm';
  button.textContent = 'Копіювати запит';
  box.append(button);
}));

deck.addEventListener('click', async (event) => {
  const button = event.target.closest('.prompt button');
  if (!button) return;
  try {
    await navigator.clipboard.writeText(button.parentElement.querySelector('p').textContent);
    button.textContent = 'Скопійовано';
  } catch {
    button.textContent = 'Виділіть текст і скопіюйте';
  }
  setTimeout(() => (button.textContent = 'Копіювати запит'), 2000);
});

// Each lesson is made of content units. List entries and table rows remain
// together semantically when there is room, and continue on the next slide
// with their original numbering or column headings.
function contentUnits(lesson) {
  const elements = [...lesson.children].slice(1);
  const units = [];

  elements.forEach((element, index) => {
    if (element.matches('ol, ul')) {
      [...element.children].forEach((item, number) => units.push({
        group: element,
        item,
        number,
        kind: 'list'
      }));
    } else if (element.matches('.table-wrap')) {
      [...element.querySelectorAll('tbody > tr')].forEach((item) => units.push({
        group: element,
        item,
        kind: 'table'
      }));
    } else if (element.matches('h3')) {
      units.push({ elements: [element, elements[index + 1]].filter(Boolean) });
    } else if (!elements[index - 1]?.matches('h3')) {
      units.push({ elements: [element] });
    }
  });

  return units;
}

function appendUnit(page, unit, previousUnit) {
  if (unit.elements) {
    const nodes = unit.elements.map((element) => element.cloneNode(true));
    page.append(...nodes);
    return () => nodes.forEach((node) => node.remove());
  }

  const continuing = previousUnit?.group === unit.group;
  let container = continuing ? page.lastElementChild : null;
  let isNew = false;
  if (!container) {
    container = unit.group.cloneNode(unit.kind === 'table');
    if (unit.kind === 'table') {
      container.querySelector('tbody').replaceChildren();
    } else if (container.matches('ol')) {
      container.start = (Number(unit.group.start) || 1) + unit.number;
    }
    page.append(container);
    isNew = true;
  }
  const item = unit.item.cloneNode(true);
  (unit.kind === 'table' ? container.querySelector('tbody') : container).append(item);
  return () => isNew ? container.remove() : item.remove();
}

function slideFits(page) {
  return page.getBoundingClientRect().height <= deck.clientHeight + 1 &&
    page.scrollWidth <= page.clientWidth + 1;
}

function paginate() {
  deck.replaceChildren();
  slides = [];
  lessons.forEach((lesson) => {
    if (lesson.classList.contains('cover')) {
      const cover = lesson.cloneNode(true);
      cover.dataset.lesson = lesson.id;
      cover.dataset.first = '0';
      cover.dataset.last = '0';
      cover.classList.add('measuring');
      deck.append(cover);
      cover.classList.toggle('oversized', !slideFits(cover));
      cover.classList.remove('measuring');
      slides.push(cover);
      return;
    }

    const units = contentUnits(lesson);
    let page;
    let previousUnit;
    let start = 0;

    function newPage(first) {
      const section = lesson.cloneNode(false);
      section.id = first ? `${lesson.id}~${first}` : lesson.id;
      section.dataset.lesson = lesson.id;
      section.dataset.first = first;
      section.dataset.last = first;
      section.append(lesson.firstElementChild.cloneNode(true));
      section.classList.add('measuring');
      deck.append(section);
      slides.push(section);
      return section;
    }

    page = newPage(0);
    units.forEach((unit, index) => {
      const undo = appendUnit(page, unit, previousUnit);
      if (!slideFits(page) && index > start) {
        undo();
        page.classList.remove('measuring');
        start = index;
        page = newPage(start);
        appendUnit(page, unit);
      }
      page.dataset.last = index;
      page.classList.toggle('oversized', !slideFits(page));
      previousUnit = unit;
    });
    page.classList.remove('measuring');
  });
}

function show(moveFocus = false) {
  const [lessonId, position = '0'] = location.hash.slice(1).split('~');
  const unit = Math.max(0, Number(position) || 0);
  const found = slides.findIndex((slide) => slide.dataset.lesson === lessonId &&
    unit >= Number(slide.dataset.first) && unit <= Number(slide.dataset.last));
  const matchingLesson = slides.findIndex((slide) => slide.dataset.lesson === lessonId);
  current = found === -1 ? Math.max(matchingLesson, 0) : found;
  const active = slides[current];
  slides.forEach((slide, index) => slide.classList.toggle('active', index === current));
  [...$('toc').querySelectorAll('a')].forEach((link) =>
    link.hash === `#${active.dataset.lesson}` ? link.setAttribute('aria-current', 'page') : link.removeAttribute('aria-current'));
  $('counter').textContent = `${current + 1} / ${slides.length}`;
  $('progress').style.width = `${((current + 1) / slides.length) * 100}%`;
  $('prev').disabled = current === 0;
  $('next').disabled = current === slides.length - 1;
  if (moveFocus) {
    const title = active.querySelector('h1, h2');
    title.tabIndex = -1;
    title.focus({ preventScroll: true });
  }
}

function go(step) {
  const target = slides[current + step];
  if (target) location.hash = target.id;
}

function reflow() {
  // The fragment identifies a lesson and content unit, so changing the
  // viewport can repack slides without changing the reader's place.
  const restoreFocus = deck.contains(document.activeElement);
  paginate();
  show(restoreFocus);
  if (menu.open) paginateContents(tocPages[tocPage]?.[0] || 0);
}

$('prev').addEventListener('click', () => go(-1));
$('next').addEventListener('click', () => go(1));
function showContentsPage(index) {
  tocPage = index;
  const items = [...$('toc').children];
  items.forEach((item, number) => { item.hidden = !tocPages[index].includes(number); });
  $('toc').start = tocPages[index][0] + 1;
  $('toc-counter').textContent = `${index + 1} / ${tocPages.length}`;
  $('toc-prev').disabled = index === 0;
  $('toc-next').disabled = index === tocPages.length - 1;
}

function paginateContents(anchor = 0) {
  const list = $('toc');
  const items = [...list.children];
  const availableHeight = list.clientHeight;
  tocPages = [[]];
  let usedHeight = 0;
  // Measure the actual labels so long, wrapping titles also fit in the dialog.
  items.forEach((item, index) => {
    item.hidden = false;
    const height = item.getBoundingClientRect().height;
    if (usedHeight + height > availableHeight && tocPages.at(-1).length) {
      tocPages.push([]);
      usedHeight = 0;
    }
    tocPages.at(-1).push(index);
    usedHeight += height;
    item.hidden = true;
  });
  showContentsPage(Math.max(0, tocPages.findIndex((page) => page.includes(anchor))));
}

$('menu-open').addEventListener('click', () => {
  menu.showModal();
  paginateContents(lessons.findIndex((lesson) => lesson.id === slides[current].dataset.lesson));
});
$('toc-prev').addEventListener('click', () => showContentsPage(tocPage - 1));
$('toc-next').addEventListener('click', () => showContentsPage(tocPage + 1));
addEventListener('hashchange', () => show(true));
addEventListener('keydown', (event) => {
  if (menu.open || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey ||
      event.target.closest('button, a, input, textarea, select, [contenteditable]')) return;
  if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
    event.preventDefault();
    go(event.key === 'ArrowRight' ? 1 : -1);
  }
});

function scheduleReflow() {
  cancelAnimationFrame(resizeFrame);
  resizeFrame = requestAnimationFrame(reflow);
}

if ('ResizeObserver' in window) {
  new ResizeObserver(scheduleReflow).observe(deck);
} else {
  addEventListener('resize', scheduleReflow);
}
document.fonts.ready.then(scheduleReflow);
paginate();
show();
