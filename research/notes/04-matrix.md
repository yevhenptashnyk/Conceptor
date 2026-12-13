# 04 — Матриця конкурентів

> Список конкурентів — [03-competitors.md](03-competitors.md); нового пошуку не робили. Продукт — [CLAUDE.md](../../CLAUDE.md).
> Матеріал зібрано 13.12.2026:
> - скріни відкритих сторінок (Playwright, без акаунта) — у [`research/screens/`](../screens/);
> - публічні сторінки, довідки й App Store — через web fetch;
> - відгуки — App Store і Product Hunt.
>
> У кабінети, закриті логіном, не заходили. Теки `research/screens/own/` немає, тож перевірку особистих скрінів пропущено.

## Кого взяли і чому

| Компанія | Група | Чому саме вона |
|---|---|---|
| **Cosmos** | Хард | Найближча за аудиторією й тоном: темна, тиха бібліотека референсів для дизайнерів. Explore відкритий без логіну, тож є що знімати. |
| **Milanote** | Хард | Єдиний у групі доводить задачу до **концепції** (moodboard із кольорами, шрифтами, нотатками) і має експорт, зокрема в Markdown, як у нас. |
| **Coolors** | Софт | Еталон нашої механіки «пробіл → нова комбінація» (lock на вдалому кольорі — дані не підтверджені). Генератор відкритий повністю. |
| **Realtime Colors** | Софт | Крутить **кілька категорій разом** (5 кольорів + 2 шрифти) і показує результат у контексті. Найближчий до наших барабанів. Повністю відкритий. |
| **Mobbin** | Аспіраційний | Найкраща таксономія розкладеного дизайну (екрани, UI-елементи, флоу). Explore відкритий без логіну. |

Savee й Eagle не взяли: Savee показує без логіну лише лендинг, Eagle — десктопний застосунок. Fonts In Use не взяли, бо не складає комбінацій. Midjourney закритий Cloudflare-перевіркою.

## Осі під наш продукт

1. **Перший екран.** Що бачить новий відвідувач без логіну.
2. **Ключова задача — «з накопиченої бази прийомів складати комбінації»** (формулювання з брифу). Як вона проходить у конкурента.
3. **«До 5 хвилин»** — головне для аудиторії з брифу (Мета: *«пошук візуальних рішень і створення концепції займає до 5 хвилин»*). Чи видно цю обіцянку швидкості одразу.
4. **Завершення задачі.** Чим закінчується робота і що людина забирає з собою.
5. **Мова інтерфейсу.**

## Матриця

Коди в дужках — джерела зі списку нижче.

| Вісь | Cosmos (хард) | Milanote (хард) | Coolors (софт) | Realtime Colors (софт) | Mobbin (аспіраційний) |
|---|---|---|---|---|---|
| **1. Перший екран** | Великий заголовок «Find your next lamp with character», рядок пошуку, CTA «Join Cosmos for free», QR «Get the app». Довкола «літають» картки-фото. **[C1]** Explore: пошук, «Selected by Cosmos», вкладки-категорії. **[C2]** | Заголовок «Get organized. Stay creative.», CTA «Sign up for free», макет дошки з фото, swatch `#FF2E58`, specimen «Abc», нотатками. Кукі-банер. **[M1]** | Одразу генератор: 5 кольорових колонок на весь екран, підказка «Press the spacebar to generate color palettes!», вікно «Hello!» з попередженням про миготіння. Реклама зверху й знизу. **[K1]** | Заголовок «Visualize Your Colors & Fonts On a Real Site», зразковий сайт, внизу панель Text / Background / Primary / Secondary / Accent + рандом, undo, експорт, Fonts. **[R1]** | Заголовок «Where teams and agents find designs that work», «600,000 shipped screens», «Join for free». Кукі-банер. **[B1]** Explore: «Browse by category» (Categories / Screens / UI Elements / Flows), Popular Collections. **[B2]** |
| **2. Ключова задача: «з накопиченої бази прийомів складати комбінації»** | Комбінацій немає. Зберегти референс одним дотиком у кластер (колекцію), шукати, слідкувати за іншими. Референс зберігається **цілим**, без виділення складової. Нотаток до збережень немає: користувачі просять «annotate or write notes». **[C3] [C4]** | Вручну: обрати шаблон moodboard → завантажити чи перетягнути фото, знайти в бібліотеці Pexels, додати Color Swatch, нотатки → розкласти на дошці. Базу збирає сам користувач; рандому немає. Сама дошка — **доступ обмежений** (логін). **[M2] [M3] [M4]** | Комбінація однієї категорії (колір). Пробіл генерує 5 кольорів; кнопки undo/redo, Adjust palette. Lock на окремому кольорі — **дані не підтверджені**: на зібраних сторінках не описаний, на скрінах не видно. Бази прийомів немає, кольори генеруються. Онбординг — тур на 13 кроків. **[K1] [K2]** | Комбінація **кількох категорій**: 5 ролей кольору + шрифти Headings / Body. Пробіл — рандом кольорів (зі схемами: monochromatic, triadic тощо) і окремо шрифтів; lock, undo; живе прев'ю на шаблонах (Landing, Dashboard, Blog). **[R1] [R2] [R3]** | Комбінацій немає. Пошук готового рішення в кураторській базі за таксономією: Categories / Screens / UI Elements / Flows, фільтри за секцією, категорією, стилем. Search і Deep Search — лише в платних планах. Відгуки: «you have to poke around a lot». **[B2] [B3] [B4]** |
| **3. «До 5 хвилин» — чи видно одразу** | **Ні.** Обіцянка — смак і відкриття («Find your next…»), а не швидкість. **[C1]** | **Ні.** Обіцянка — порядок («Get organized»). Швидкість ніде не заявлена. **[M1]** | **Так.** У `<title>`: «The super fast color palettes generator!». Результат — з першого натискання пробілу. **[K1] [K3]** | **Так, ділом, а не словом.** Прев'ю живе на першому екрані, рандом на пробіл. Слова «швидко» немає. **[R1]** | **Так.** Лендинг: «Design research took hours. Now, it's one search.» **[B1]** |
| **4. Завершення задачі** | Соціальне: публічний кластер, профіль, спільні колекції, підписки. **Експорту немає.** **[C3]** | Файл або посилання: Export → PDF, PNG (одна сторінка), Word, **Markdown**, Plain text, ZIP із файлами; шерінг посиланням (view-only без логіну, пароль, embed). **[M5] [M6]** | Файл або код: URL, Share, PDF, Image, CSS, ASE, SVG, Code, Tailwind, Embed. Розширені опції — Pro. Збереження — після входу; free: 10 палітр, 1 проєкт. **[K2] [K4]** | Код: CSS, Tailwind, SCSS, пресети (shadcn, MUI, Bootstrap…), .zip/.png, Share Link (стан у URL), Figma-плагін. Без акаунта, безкоштовно. **[R1] [R2] [R5]** | Збереження в колекції (free — 3), copy to Figma і download — обмежено на free, повністю на Pro; MCP для AI-агентів — Pro+. **[B1] [B3]** |
| **5. Мова інтерфейсу** | Англійська. App Store: «EN English», вибору мови на вебі немає. **[C3] [C4]** | Англійська. App Store: «English», хоча release notes кажуть про португальську. Довідка — 11 мов. **[M5] [M7]** | Англійська. App Store: «EN English». **[K3]** | Англійська; інших мов не знайдено. **[R1] [R2]** | Англійська; мова ніде не вказана, інших не видно. **[B1] [B2]** |

## Джерела

**Cosmos**
- **[C1]** [screens/cosmos-01-home.png](../screens/cosmos-01-home.png) — https://www.cosmos.so/
- **[C2]** [screens/cosmos-02-explore.png](../screens/cosmos-02-explore.png), [cosmos-04-category-typography.png](../screens/cosmos-04-category-typography.png) — https://www.cosmos.so/explore
- **[C3]** [screens/cosmos-05-appstore.png](../screens/cosmos-05-appstore.png) — App Store: опис, мова, відгуки, відповідь розробника. https://apps.apple.com/us/app/cosmos-search-discover/id1577975475
- **[C4]** [screens/cosmos-03-cluster.png](../screens/cosmos-03-cluster.png) — публічний кластер: https://www.cosmos.so/art/department-store-scenes

**Milanote**
- **[M1]** [screens/milanote-01-home.png](../screens/milanote-01-home.png) — https://milanote.com/
- **[M2]** [screens/milanote-02-moodboard-templates.png](../screens/milanote-02-moodboard-templates.png), [milanote-03-template.png](../screens/milanote-03-template.png) — https://milanote.com/templates/moodboards/fashion-moodboard
- **[M3]** Кроки створення moodboard (Upload, Pexels, Color Swatch) — та сама сторінка шаблону.
- **[M4]** [screens/milanote-04-app.png](../screens/milanote-04-app.png) — https://app.milanote.com/ перенаправляє на `/login`: **доступ обмежений**.
- **[M5]** Експорт: https://help.milanote.com/en/articles/111395-exporting-your-work
- **[M6]** Шерінг: https://help.milanote.com/en/articles/4324593-sharing-a-board
- **[M7]** [screens/milanote-05-appstore.png](../screens/milanote-05-appstore.png) — https://apps.apple.com/us/app/milanote/id1433852790

**Coolors**
- **[K1]** [screens/coolors-01-home.png](../screens/coolors-01-home.png), [coolors-02-generator.png](../screens/coolors-02-generator.png), [coolors-03-generator-spin.png](../screens/coolors-03-generator-spin.png) — https://coolors.co/generate
- **[K2]** Меню Export і PRO-позначки — текст сторінки https://coolors.co/generate. Скрін меню зняти не вдалося: його перекриває тур.
- **[K3]** [screens/coolors-04-appstore.png](../screens/coolors-04-appstore.png) — https://apps.apple.com/us/app/coolors/id956480678
- **[K4]** Ліміти free-плану — https://coolors.co/

**Realtime Colors**
- **[R1]** [screens/realtime-colors-01-home.png](../screens/realtime-colors-01-home.png), [realtime-colors-02-randomized.png](../screens/realtime-colors-02-randomized.png) — https://www.realtimecolors.com/
- **[R2]** [screens/realtime-colors-03-docs.png](../screens/realtime-colors-03-docs.png) — https://www.realtimecolors.com/docs/how-it-works
- **[R3]** https://www.realtimecolors.com/docs/about-realtime-colors
- **[R5]** Відгуки — https://www.producthunt.com/products/real-time-colors/reviews

**Mobbin**
- **[B1]** [screens/mobbin-01-home.png](../screens/mobbin-01-home.png) — https://mobbin.com/
- **[B2]** [screens/mobbin-02-explore.png](../screens/mobbin-02-explore.png) — https://mobbin.com/explore/mobile
- **[B3]** [screens/mobbin-03-pricing.png](../screens/mobbin-03-pricing.png) — https://mobbin.com/pricing
- **[B4]** Відгуки — https://www.producthunt.com/products/mobbin/reviews

> **Що з доступом без логіну:**
> - дошка Milanote — **доступ обмежений**;
> - збереження, колекції та копіювання в Mobbin, Cosmos і Coolors — **доступ обмежений**: описано за публічними сторінками, цінами й довідками, кабінети не відкривали;
> - окремі сторінки застосунків у Mobbin — **не перевірено**: на сторінці Explore посилань на них не знайдено.
>
> **Що виправлено відносно 03:** там було «Mobbin — лише лендинг». Насправді Explore з категоріями й колекціями відкритий; закриті пошук, копіювання й більшість переглядів.

---

## Три спільні патерни ринку

1. **Перегляд відкритий, збереження — за логіном, ліміт збережень — межа free-плану.** Coolors — 10 палітр, Mobbin — 3 колекції, у Milanote гості можуть додати до 100 карток. **[K4] [B3] [M6]**
2. **Перший екран веде до однієї головної дії:** пошук (Cosmos, Mobbin), генерація на пробіл (Coolors, Realtime) або «Sign up» (Milanote). Генератори показують продукт у дії вже на першому екрані, без реєстрації. **[C1] [K1] [R1] [B1] [M1]**
3. **Тільки англійська.** Усі п'ять — англомовні, без вибору мови в продукті. Локалізована хіба що довідка Milanote. **[C3] [M7] [K3] [R1] [B1]**

## Три відмінності

1. **Ціле чи складова.** Cosmos і Milanote працюють із цілим референсом. Coolors, Realtime Colors і Mobbin — зі складовою (колір, шрифт, UI-елемент, флоу). Складову з **власного** референсу не виділяє ніхто, і це наша ніша.
2. **Звідки береться вміст.** Генерується (Coolors, Realtime), збирається самим користувачем чи спільнотою (Cosmos, Milanote) або курується командою (Mobbin). Conceptor змішує кураторську seed-базу й власні елементи. Такої моделі немає ні в кого з п'яти.
3. **Чим закінчується.** Соціальним шерінгом без експорту (Cosmos), документом або посиланням (Milanote, зокрема Markdown), кодом (Coolors, Realtime) або Figma й MCP для агентів (Mobbin). Наш `.md` skill set найближчий до Mobbin MCP і Milanote Markdown, але подає **стиль як інструкцію**, а не як вміст дошки.

## Три відкриті питання до PM

1. **Прев'ю комбінації в контексті — у MVP чи пізніше?** Realtime Colors доводить, що комбінацію зрозуміліше бачити на макеті, ніж набором swatch, і це хвалять у відгуках **[R5]**. Наш бриф показує по центру лише набір елементів. Чи достатньо цього, щоб укластися в «до 5 хвилин»?
2. **Чим наш `.md` цінніший за Markdown-експорт Milanote?** Milanote вже експортує дошку в Markdown **[M5]**. Хто читає наш skill set (Claude, колега, клієнт) і що в ньому має бути понад перелік елементів: правила використання, пропорції, заборони?
3. **Що буде одиницею ліміту у майбутньому freemium?** Ринок обмежує збереження: палітри, колекції, картки. У нас можна обмежити власні елементи, збережені комбінації або експорти. Від цього залежить, що в MVP вже треба рахувати й зберігати окремо.
