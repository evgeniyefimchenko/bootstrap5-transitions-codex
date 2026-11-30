# Bootstrap 5 Transitions Codex

Каталог готовых анимаций и микровзаимодействий для интерфейсов на Bootstrap 5.

Проект помогает быстро добавить аккуратные transition-эффекты к обычным Bootstrap-компонентам: кнопкам, модальным окнам, dropdown-меню, toast-уведомлениям, формам, карточкам, таблицам, навигации, skeleton-загрузчикам и другим элементам интерфейса.

Главная идея простая: подключить CSS-файл, добавить один `bsx-*` класс к Bootstrap-разметке и получить готовый эффект без переписывания компонента.

## Установка в Codex

Установите Agent Skill по точному URL каталога:

```text
$skill-installer install https://github.com/evgeniyefimchenko/bootstrap5-transitions-codex/tree/main/.agents/skills/bootstrap5-transitions
```

После установки перезапустите Codex или откройте новую сессию.

Проверка:

```text
Use $bootstrap5-transitions.
Add a safe CSS-only press effect to a Bootstrap 5 button.
```

Корневой URL репозитория не является URL каталога skill. Устанавливать нужно именно `.agents/skills/bootstrap5-transitions`.

Каталог skill самодостаточный: production CSS, Vanilla JS runtime, references и snippets находятся внутри установленного skill. `demo/assets/js/demo.js` нужен только демо-странице и не является production-зависимостью.

## Для кого этот проект

Проект подходит разработчикам, которые уже используют Bootstrap 5 и хотят быстро улучшить визуальную отзывчивость интерфейса.

Можно использовать в:

- обычных HTML/PHP-проектах;
- Symfony и Laravel;
- Bitrix;
- CS-Cart;
- Bootstrap-админках;
- CRM/ERP-панелях;
- legacy-проектах на Bootstrap 5.

Эффекты состоят из CSS-классов и небольшого опционального Vanilla JS runtime для состояний, которые невозможно выразить только CSS.

## Что внутри

Каталог разделён на две части:

```text
core      — базовые эффекты для частого использования
extended  — дополнительные эффекты для более специфичных UI-сценариев
```

В каталоге есть эффекты для:

* Modal / Dialog;
* Dropdown / Menu;
* Offcanvas / Drawer;
* Toast / Notification;
* Alert / Feedback;
* Button;
* Forms / Validation;
* Cards;
* Tabs / Navs / Pills;
* Accordion / Collapse;
* Navbar / Sidebar;
* Badge / Counter;
* Tables / Lists;
* Skeleton / Loading;
* Images / Media;
* Tooltips / Popovers;
* Progress / Steps;
* Page / Layout.

## Быстрое подключение

### Вариант 1: Локальные файлы (рекомендуется)

Подключите CSS из установленного skill:

```html
<link rel="stylesheet" href=".agents/skills/bootstrap5-transitions/assets/css/bootstrap5-transitions.css">
```

Добавьте нужный класс к Bootstrap-компоненту:

```html
<button class="btn btn-primary bsx-button-press">
  Сохранить
</button>
```

Готово. Кнопка получает мягкий press-эффект без дополнительного JavaScript.

### Вариант 2: Через CDN (jsDelivr GitHub)

Для прототипов и демо можно подключить напрямую с GitHub через jsDelivr:

```html
<!-- CSS -->
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/evgeniyefimchenko/bootstrap5-transitions-codex@main/.agents/skills/bootstrap5-transitions/assets/css/bootstrap5-transitions.css">

<!-- JS runtime (только если используете эффекты с Requires JS: yes) -->
<script src="https://cdn.jsdelivr.net/gh/evgeniyefimchenko/bootstrap5-transitions-codex@main/.agents/skills/bootstrap5-transitions/assets/js/bootstrap5-transitions.js"></script>
```

⚠️ **Важно:** Для production используйте локальную копию файлов. CDN подходит только для быстрых экспериментов.

### Если эффект требует JavaScript

Когда в каталоге для эффекта указано `Requires JS: yes`, после Bootstrap Bundle подключите runtime:

```html
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js"></script>
<script src=".agents/skills/bootstrap5-transitions/assets/js/bootstrap5-transitions.js"></script>
```

Runtime обслуживает только необходимые состояния: показ toast, loading/success кнопок, изменение строк и счётчиков, drag-состояние файла и scroll reveal. `demo/assets/js/demo.js` нужен только странице каталога и не должен подключаться в приложении.

**Graceful Degradation:** Все элементы остаются видимыми даже без JS — просто анимация не воспроизведется.

## Пример: модальное окно

```html
<button
  type="button"
  class="btn btn-primary bsx-button-press"
  data-bs-toggle="modal"
  data-bs-target="#exampleModal"
>
  Открыть окно
</button>

<div
  class="modal fade bsx-modal-scale"
  id="exampleModal"
  tabindex="-1"
  aria-labelledby="exampleModalLabel"
  aria-hidden="true"
>
  <div class="modal-dialog modal-dialog-centered">
    <div class="modal-content">
      <div class="modal-header">
        <h5 class="modal-title" id="exampleModalLabel">
          Пример окна
        </h5>

        <button
          type="button"
          class="btn-close"
          data-bs-dismiss="modal"
          aria-label="Закрыть"
        ></button>
      </div>

      <div class="modal-body">
        Мягкое появление модального окна на Bootstrap 5.
      </div>
    </div>
  </div>
</div>
```

## Пример: карточка

```html
<div class="card bsx-card-hover-lift">
  <div class="card-body">
    <h5 class="card-title">Карточка</h5>
    <p class="card-text">
      При наведении карточка слегка приподнимается.
    </p>
  </div>
</div>
```

## Пример: ошибка формы

```html
<div class="mb-3 bsx-form-invalid-shake">
  <label for="email" class="form-label">Email</label>
  <input
    type="email"
    class="form-control is-invalid"
    id="email"
    value="wrong-email"
  >
  <div class="invalid-feedback">
    Укажите корректный email.
  </div>
</div>
```

## Именование классов

Все классы проекта используют префикс `bsx-`.

Примеры:

```text
bsx-modal-scale
bsx-button-press
bsx-card-hover-lift
bsx-form-invalid-shake
bsx-skeleton-shimmer
```

Префикс нужен, чтобы эффекты не конфликтовали с Bootstrap, темой сайта или классами вашего проекта.

## Совместимость

Проект рассчитан на Bootstrap 5.3 и обычную Bootstrap-разметку.

**Требования:**
- Bootstrap 5.0+ (рекомендуется 5.3)
- Vanilla JS (без зависимостей кроме Bootstrap CSS/Bundle)
- Современные браузеры: Chrome 90+, Firefox 88+, Safari 14+, Edge 90+

Поддерживаются:

* Bootstrap 5.3;
* обычная HTML-разметка;
* PHP-шаблоны;
* Twig и Blade;
* Vanilla JS для эффектов, которым требуется изменение состояния.

**Не требуется:**
- Node.js / npm build process
- jQuery или другие библиотеки
- Webpack/Vite/Rollup
- CSS preprocessors (Sass/Less)

## Важное отличие

Репозиторий не поставляет отдельные UI-компоненты и не заменяет Bootstrap API. Он добавляет CSS-классы, HTML-сниппеты и небольшой runtime для явно отмеченных интерактивных примеров.

## Scenario-first effect selection

Проект — не просто список анимаций. Каждый effect содержит metadata, чтобы Codex и разработчик выбирали его по реальному UI-сценарию:

* `kind`;
* `density`;
* `risk`;
* `cssProperties`;
* `bootstrapStates`;
* `requiresMarkupChange`;
* `scenario`.

Это помогает выбирать тихий admin-safe feedback вместо декоративного motion.

Пример запроса:

```text
Use $bootstrap5-transitions.
Improve this Bootstrap 5 admin table.
Context: dense admin UI.
Scenario: row updated after Ajax save.
Prefer safe CSS-only effect.

Expected selection:
bsx-crud-row-updated-flash
kind: data-change
density: dense-admin
risk: safe
```

## Codex Agent Skill

В репозитории есть Codex Agent Skill:

```text
.agents/skills/bootstrap5-transitions/SKILL.md
```

Он нужен для того, чтобы Codex мог сам выбирать подходящие Bootstrap 5 transition-паттерны при работе с проектом.

### 🤖 AI Auto-Discovery Support

**Новое!** Добавлен манифест `.ai-skill.json` в корень проекта для автоматического обнаружения скилла AI-агентами:

```json
{
  "name": "bootstrap5-transitions",
  "version": "1.0.0",
  "skillFile": ".agents/skills/bootstrap5-transitions/SKILL.md",
  "catalog": ".agents/skills/bootstrap5-transitions/references/catalog.md",
  "snippetsDir": ".agents/skills/bootstrap5-transitions/snippets/",
  "runtimeJs": "src/bootstrap5-transitions.js"
}
```

Теперь любой AI-агент (Claude, Cursor, GitHub Copilot) может:
1. Прочитать `.ai-skill.json` → понять структуру проекта
2. Автоматически найти SKILL.md и catalog.md
3. Выбрать нужные сниппеты из snippets/
4. Подключить runtime JS если требуется

### Как агент должен подключать скилл

**Сценарий:** Пользователь говорит *"Подключи этот skill https://github.com/evgeniyefimchenko/bootstrap5-transitions-codex"*

**Шаги агента:**
1. Клонирует репозиторий или читает через GitHub API
2. Читает `.ai-skill.json` → получает карту проекта
3. Открывает `SKILL.md` → изучает инструкции и паттерны
4. Смотрит `catalog.md` → выбирает эффекты по категории
5. Проверяет `data-bsx-attributes.md` → понимает атрибуты
6. Копирует подходящие сниппеты из `snippets/`
7. Если эффект требует JS → добавляет комментарий и подключает runtime
8. Проверяет graceful degradation → элементы видны без JS

Пример задачи для Codex:

```text
Добавь мягкую анимацию открытия для Bootstrap 5 modal.
Используй bootstrap5-transitions.
Не ломай текущую разметку и data-bs-* атрибуты.
```

Codex должен подобрать подходящий класс, например:

```text
bsx-modal-scale
```

и применить его к существующей Bootstrap-разметке.

## Agent Skill quality rules

Полные правила находятся в `.agents/skills/bootstrap5-transitions/SKILL.md`.

Коротко:

* сохранять Bootstrap 5 разметку, lifecycle, `data-bs-*`, ARIA, labels и live regions;
* не добавлять jQuery, frontend frameworks, animation libraries, build tooling или production dependencies;
* использовать CSS-first подход и `bsx-*` классы;
* подключать `.agents/skills/bootstrap5-transitions/assets/js/bootstrap5-transitions.js` только для эффектов с `Requires JS: yes`;
* не использовать `demo/assets/js/demo.js` в production snippets;
* не использовать `transition: all` и не анимировать layout-свойства;
* проверять reduced motion, keyboard accessibility, focus visibility и контраст.

## Как использовать вручную

1. Найдите подходящий эффект в каталоге.
2. Подключите `.agents/skills/bootstrap5-transitions/assets/css/bootstrap5-transitions.css`.
3. Добавьте нужный `bsx-*` класс к Bootstrap-компоненту.
4. Для эффекта с `Requires JS: yes` подключите `.agents/skills/bootstrap5-transitions/assets/js/bootstrap5-transitions.js`.
5. Проверьте поведение, клавиатуру, ARIA и reduced motion.
6. При необходимости настройте CSS-переменные длительности и easing.

## CSS-переменные

Проект использует CSS-переменные для единых скоростей и easing:

```css
:root {
  --bsx-duration-sm: 140ms;
  --bsx-duration-md: 220ms;
  --bsx-duration-lg: 360ms;

  --bsx-ease-out: cubic-bezier(.16, 1, .3, 1);
  --bsx-ease-in-out: cubic-bezier(.65, 0, .35, 1);
}
```

Их можно переопределить в своём проекте:

```css
:root {
  --bsx-duration-md: 180ms;
}
```

## Reduced motion

Проект учитывает системную настройку уменьшения анимаций:

```css
@media (prefers-reduced-motion: reduce) {
  /* motion-safe fallback */
}
```

Если пользователь включил reduced motion, эффекты становятся минимальными и не мешают работе интерфейса.

## Структура проекта

```text
.agents/
  skills/
    bootstrap5-transitions/
      SKILL.md
      assets/
        css/
          bootstrap5-transitions.css
          core.css
          extended.css
        js/
          bootstrap5-transitions.js
      references/
        catalog.md
        decision-table.md
        implementation-rules.md
      snippets/
        core/
        extended/

demo/
  assets/
    js/
      demo.js
      effects-data.js

scripts/
index.html
```

## Когда использовать

Используйте этот проект, если нужно:

* быстро оживить Bootstrap-интерфейс;
* добавить feedback на действия пользователя;
* улучшить формы и валидацию;
* сделать аккуратные hover/focus/active-состояния;
* добавить skeleton/loading-состояния;
* привести UI-анимации к единому стилю;
* дать Codex готовый каталог transition-паттернов.

## Когда не подходит

Проект не заменяет полноценные animation-фреймворки.

Если нужна сложная timeline-анимация, canvas/WebGL, motion design уровня промо-сайта или сложная choreography-анимация между страницами, лучше использовать специализированные инструменты.
