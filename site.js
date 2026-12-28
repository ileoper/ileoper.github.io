const translations = {
  "about": [
    "Обо мне",
    "About"
  ],
  "education": [
    "Образование",
    "Education"
  ],
  "olympiads": [
    "Олимпиады",
    "Olympiads"
  ],
  "name": [
    "Леонид Перминов",
    "Leonid Perminov"
  ],
  "role": [
    "Олимпиадный программист и студент ИТМО",
    "Competitive programmer and ITMO student"
  ],
  "distinction": [
    "Призёр множества олимпиад I уровня по информатике",
    "Prizewinner in multiple Level I informatics olympiads"
  ],
  "bio": [
    "Учусь на программе AI360 в ИТМО и участвую в соревнованиях по программированию.",
    "I study AI360 at ITMO University and compete in programming contests."
  ],
  "location": [
    "Локация",
    "Location"
  ],
  "city": [
    "Санкт-Петербург",
    "Saint Petersburg"
  ],
  "university": [
    "Университет ИТМО",
    "ITMO University"
  ],
  "program": [
    "Программа AI360",
    "AI360 program"
  ],
  "present": [
    "Сейчас",
    "Present"
  ],
  "school": [
    "Юношеская математическая школа",
    "Youth Mathematics School"
  ],
  "subject": [
    "Математика",
    "Mathematics"
  ],
  "past": [
    "Ранее",
    "Previously"
  ],
  "contestTitle": [
    "Олимпиады по программированию",
    "Programming olympiads"
  ],
  "olympiad0": [
    "Московская олимпиада школьников",
    "Moscow School Olympiad"
  ],
  "prize": [
    "Призёр",
    "Prizewinner"
  ],
  "olympiad1": [
    "Олимпиада школьников СПбГУ",
    "Saint Petersburg State University Olympiad"
  ],
  "olympiad2": [
    "Когнитивные технологии",
    "Cognitive Technologies"
  ],
  "olympiad3": [
    "Высшая проба",
    "Vysshaya Proba"
  ],
  "top": [
    "Наверх",
    "Back to top"
  ]
};

const root = document.documentElement;
const theme = document.querySelector('#theme');
const languages = document.querySelectorAll('.language button');
const nav = document.querySelector('nav');
const channel = document.querySelectorAll('.socials a')[1];
const links = Array.from(nav.querySelectorAll('a'));
const sections = links.map(a => document.querySelector(a.hash));
const header = document.querySelector('header');

function remember(key, value) {
  try { localStorage.setItem('ileoper-' + key, value); } catch {}
}

function updateThemeLabel() {
  const ru = root.lang === 'ru';
  const night = root.dataset.theme === 'night';
  theme.setAttribute('aria-label', night ? (ru ? 'Светлая тема' : 'Light theme') : (ru ? 'Тёмная тема' : 'Dark theme'));
}

function setLanguage(lang) {
  const en = lang === 'en';
  root.lang = lang;
  document.querySelectorAll('[data-i]').forEach(element => {
    element.textContent = translations[element.dataset.i][en ? 1 : 0];
  });
  document.title = translations.name[en ? 1 : 0] + ' — ileoper.github.io';
  document.querySelector('img').alt = translations.name[en ? 1 : 0];
  document.querySelector('.language').setAttribute('aria-label', en ? 'Language' : 'Выбор языка');
  document.querySelector('.socials').setAttribute('aria-label', en ? 'Social links' : 'Социальные сети');
  nav.setAttribute('aria-label', en ? 'Sections' : 'Разделы');
  channel.setAttribute('aria-label', en ? 'Telegram Channel' : 'Телеграм-канал');
  languages.forEach(button => button.setAttribute('aria-pressed', String(button.lang === lang)));
  updateThemeLabel();
}

function highlight() {
  const top = header.offsetHeight;
  const bottom = scrollY + innerHeight >= root.scrollHeight - 3;
  let index = 0;
  if (scrollY > 4) {
    if (sections[1].getBoundingClientRect().top <= top + 90) index = 1;
    if (sections[2].getBoundingClientRect().top <= top + 90) index = 2;
    if (bottom) {
      index = location.hash === '#education' && sections[1].getBoundingClientRect().top >= top - 4 ? 1 : 2;
    }
  }
  links.forEach((link, i) => {
    if (i === index) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}

languages.forEach(button => button.addEventListener('click', () => {
  setLanguage(button.lang);
  remember('language', button.lang);
  highlight();
}));
theme.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'night' ? 'day' : 'night';
  remember('theme', root.dataset.theme);
  updateThemeLabel();
});
let language = 'ru';
try { if (localStorage.getItem('ileoper-language') === 'en') language = 'en'; } catch {}
setLanguage(language);
highlight();
for (const event of ['scroll', 'resize', 'hashchange', 'pageshow']) {
  window.addEventListener(event, highlight, {passive: true});
}
