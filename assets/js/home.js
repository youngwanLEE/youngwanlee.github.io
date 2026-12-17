const menu = document.querySelector('#menu');
const navigation = document.querySelector('#navigation');
const header = document.querySelector('header');
const navLinks = [...navigation.querySelectorAll('a')];
const sections = navLinks.map(link => document.getElementById(link.hash.slice(1)));

function setMenu(open) {
  menu.setAttribute('aria-expanded', open);
  menu.querySelector('use').setAttribute('href', open ? '#close' : '#bars');
  navigation.classList.toggle('open', open);
}
menu.hidden = false;
menu.addEventListener('click', () => setMenu(!navigation.classList.contains('open')));
document.addEventListener('click', event => {
  if (navigation.classList.contains('open') && !menu.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && navigation.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});

function highlightSection() {
  const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  const activeTop = header.offsetHeight * 1.5;
  const index = atEnd ? sections.length - 1 : sections.reduce((current, section, i) =>
    section.getBoundingClientRect().top <= activeTop ? i : current, 0);
  if (!navLinks[index].hasAttribute('aria-current')) {
    navLinks.forEach(link => link.removeAttribute('aria-current'));
    navLinks[index].setAttribute('aria-current', 'location');
  }
}
window.addEventListener('scroll', highlightSection, { passive: true });
window.addEventListener('resize', highlightSection);

const news = document.querySelector('#toggle-news');
const olderNews = [...document.querySelectorAll('#updates > div')].slice(4);
function showNews(expanded) {
  olderNews.forEach(row => row.hidden = !expanded);
  news.setAttribute('aria-expanded', expanded);
  news.querySelector('span').textContent = expanded ? 'Show less' : 'View all news';
}
news.hidden = !olderNews.length;
showNews(false);
news.addEventListener('click', () => showNews(news.getAttribute('aria-expanded') !== 'true'));

const filters = document.querySelector('#filters');
const query = document.querySelector('#query');
const typeFilter = document.querySelector('#type');
const topicFilter = document.querySelector('#topic');
const yearFilter = document.querySelector('#year');
const reset = document.querySelector('#reset');
const groups = document.querySelectorAll('.year-group');
const normalize = text => text.toLowerCase().replace(/[–—‑]/g, '-').replace(/[*†]/g, '');
const papers = [...document.querySelectorAll('.year-group article')].map(row => {
  const fields = row.querySelectorAll('h4, .authors, .venue');
  const values = Array.from(fields, field => field.textContent);
  const type = typeFilter.querySelector(`option[value="${row.id[0]}"]`).textContent;
  const keywords = Array.from(row.querySelectorAll('.keywords li'), tag => tag.textContent);
  values.push(type, row.dataset.topic, row.dataset.year, ...keywords);
  return { row, keywords, text: normalize(values.join(' ')) };
});

function filterPapers() {
  const terms = normalize(query.value.trim()).split(/\s+/);
  let count = 0;
  for (const { row, keywords, text } of papers) {
    row.hidden = !(row.id.startsWith(typeFilter.value)
      && (!yearFilter.value || row.dataset.year === yearFilter.value)
      && (!topicFilter.value || row.dataset.topic === topicFilter.value || keywords.includes(topicFilter.value))
      && terms.every(term => /^[cjwp]\d+$/.test(term)
        ? row.id === term.toUpperCase() : text.includes(term)));
    if (!row.hidden) count++;
  }
  groups.forEach(group => group.hidden = !group.querySelector('article:not([hidden])'));
  reset.hidden = ![query, typeFilter, topicFilter, yearFilter].some(input => input.value);
  document.querySelector('#count').textContent = count
    ? `${count} publication${count === 1 ? '' : 's'}`
    : 'No matching publications';
}
function clearFilters() {
  filters.reset();
  filterPapers();
}
filters.hidden = false;
filters.addEventListener('submit', event => event.preventDefault());
filters.addEventListener('input', filterPapers);
reset.addEventListener('click', () => {
  clearFilters();
  query.focus();
});
filterPapers();

// Keep links from News and browser history usable even with an active search.
function revealPaper() {
  const paper = document.getElementById(location.hash.slice(1));
  if (paper?.matches('article[hidden]')) {
    clearFilters();
    paper.scrollIntoView();
  }
}
window.addEventListener('hashchange', revealPaper);
revealPaper();
highlightSection();

function setupCopyDialog(dialog, content) {
  const copy = dialog.querySelector('.copy-button');
  const label = copy.querySelector('span');
  const initialLabel = label.textContent;
  dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(content.textContent);
      label.textContent = 'Copied!';
    } catch {
      window.getSelection().selectAllChildren(content);
      label.textContent = 'Selected for manual copy';
    }
  });
  return () => {
    label.textContent = initialLabel;
    dialog.showModal();
  };
}

const emailButton = document.querySelector('#show-email');
const showEmail = setupCopyDialog(document.querySelector('#email-dialog'), document.querySelector('#email-address'));
emailButton.hidden = false;
emailButton.addEventListener('click', showEmail);

const citation = document.querySelector('#citation');
const bibtex = citation.querySelector('code');
const showCitation = setupCopyDialog(citation, bibtex);
for (const { row } of papers) {
  const cite = row.querySelector('.cite');
  const title = row.querySelector('h4 a');
  cite.hidden = false;
  cite.setAttribute('aria-label', 'Cite ' + title.textContent);
  cite.addEventListener('click', () => {
    document.querySelector('#cite-paper').textContent = title.textContent;
    document.querySelector('#source').href = title.href;
    bibtex.textContent = row.querySelector('template').content.textContent.trim();
    showCitation();
  });
}
// Render the same public aggregates on the map and in the accessible list.
const totalVisits = document.querySelector('.visit-total strong');
if (totalVisits) {
  const numbers = new Intl.NumberFormat('en');
  const regions = typeof Intl.DisplayNames === 'function'
    ? new Intl.DisplayNames(['en'], { type: 'region' }) : null;
  totalVisits.textContent = numbers.format(Number(totalVisits.textContent));
  const countries = new Map(Array.from(document.querySelectorAll('.world-map [data-country]'),
    path => [path.dataset.country, path]));
  for (const row of document.querySelectorAll('.country-list li')) {
    const code = row.dataset.region;
    const count = Number(row.lastElementChild.textContent);
    if (!/^[A-Z]{2}$/.test(code)) continue;
    const name = regions?.of(code) || code;
    row.firstElementChild.textContent = name;
    row.lastElementChild.textContent = numbers.format(count);
    const path = countries.get(code);
    if (!path || !count) continue;
    path.classList.add('visited');
    const label = document.createElementNS('http://www.w3.org/2000/svg', 'title');
    label.textContent = name + ' · ' + numbers.format(count);
    path.append(label);
  }
}

// Only the published homepage should send a visit, even if a production
// build is opened from disk, a preview server or a fork.
const globe = document.querySelector('[data-globe-key]');
if (globe && location.origin === 'https://youngwanlee.github.io' &&
    ['/', '/index.html'].includes(location.pathname)) {
  const map = document.querySelector('.world-map');
  const stats = document.querySelector('.visitor-stats');
  const script = document.createElement('script');
  script.id = 'mmvst_globe';
  script.src = 'https://mapmyvisitors.com/globe.js?d=' + encodeURIComponent(globe.dataset.globeKey);

  // The widget adds the public statistics link after loading its data.
  const observer = new MutationObserver(() => {
    const link = globe.querySelector('#mmvst_a[href]');
    if (!link || !link.href.startsWith('https://mapmyvisitors.com/web/')) return;
    observer.disconnect();
    clearTimeout(timeout);
    link.setAttribute('aria-label', 'Visitor map and traffic statistics');
    stats.href = link.href;
    stats.hidden = false;
  });
  observer.observe(globe, { childList: true, subtree: true, attributeFilter: ['href'] });
  function showFallback() {
    observer.disconnect();
    clearTimeout(timeout);
    globe.hidden = true;
    map.removeAttribute('hidden');
    document.querySelector('.visitor-caption').textContent = 'Visitor statistics are temporarily unavailable.';
  }
  const timeout = setTimeout(showFallback, 15000);
  script.onerror = showFallback;
  map.setAttribute('hidden', '');
  globe.hidden = false;
  globe.append(script);
}
