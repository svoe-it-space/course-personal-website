# Svoe: курс «Власний сайт»

Курс, на якому учасники створюють і публікують особистий сайт за допомогою Codex, GitHub Pages
і Firebase. Сам курс: це сайт зі слайдами в `index.html`, опублікований за адресою
https://svoeit.space/course-personal-website/

## Репозиторії

| Репозиторій | Що це |
|---|---|
| [course-personal-website](https://github.com/svoe-it-space/course-personal-website) | цей курс |
| [template-personal-website](https://github.com/svoe-it-space/template-personal-website) | стартовий сайт, який учасники копіюють скільки завгодно разів |
| [workflows](https://github.com/svoe-it-space/workflows) | спільні перевірки та публікація для всіх сайтів |
| [svoe-it-space.github.io](https://github.com/svoe-it-space/svoe-it-space.github.io) | головна сторінка svoeit.space зі списком курсів |

Новий курс: ще один репозиторій `course-...` і посилання на головній сторінці.

## Налаштування для організатора

- DNS (зроблено): `CNAME @` і `CNAME *` вказують на `svoe-it-space.github.io`.
- **Підтвердьте домен**: Settings організації, Pages, Add a domain, потім додайте TXT-запис.
  Із записом `*` саме це не дає стороннім користувачам GitHub зайняти `будь-що.svoeit.space`.
- Запрошуйте учасників в організацію та залишайте їх у ній, щоб вони могли створювати нові сайти.
- Базовий доступ до репозиторіїв тримайте на рівні **Read**, щоб учасники не змінювали чужі сайти
  та спільні workflows.
- Дозвольте застосунку Codex / ChatGPT доступ до організації, якщо учасники користуються Codex у браузері.

Окремо налаштовувати DNS для учасників не потрібно. Будь-який вільний піддомен отримує той, хто зайняв його першим.

## SEO

`__SITE_URL__` в HTML, `robots.txt` і `sitemap.xml` замінюється на справжню адресу під час публікації,
тому після зміни домену досить опублікувати сайт ще раз.

Додайте домен у [Google Search Console](https://search.google.com/search-console) і надішліть
`sitemap.xml`. Картинка попереднього перегляду: `assets/og.png`.

## Ще не перевірено

Контактна форма з Firebase і кроки учасника в Codex та GitHub Desktop не проходили повної перевірки.
Зробіть пробний прохід із тестовим учасником перед першою групою.
