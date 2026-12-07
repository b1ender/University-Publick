---
name: webview-game-hardening
description: >-
  Адаптация однофайловой HTML5-игры в game-core/index.html под мобильные и десктопные WebView (CSS тач-защита, safe-area и Zero-Bundler мост сохранений для Capacitor и Tauri v2) без изменения графики и контента.
---

# WebView Game Hardening (Zero-Bundler)

## Железные запреты
- Запрещено менять 3D/2.5D-рендеринг `<canvas id="world">`, модели, палитру, вёрстку экранов, кнопки управления, механику пирамиды и массив `LEVELS` (тексты УК РФ, вопросы, кейсы).
- Запрещено переводить существующие `<script>` на `type="module"`, добавлять `import` в HTML или подключать сборщики к ядру игры.
- Запрещено изменять исходники в корне проекта и в `backup/`.

## Алгоритм выполнения

### Шаг 1. Инспекция (`backup/index.html`)
1. Точечно прочитать конец `backup/index.html` и CSS-блок в `<head>`.
2. Зафиксировать точные имена глобальных переменных и функций: ключ `localStorage` (`KEY`), объект состояния (`state`), сохранение (`save`), валидация (`valid`), уведомления (`toast`), обновление UI (`closeModal`, `home`), экспорт (`exportSave`) и импорт (`importSave`), а также CSS-селекторы кнопок (`.dpad`, `.camera-controls`, `.nav button`, `.iconbtn`, `.topbar`, `.wrap`).

### Шаг 2. Компактный CSS-патч перед `</head>`
Добавить минимальный `<style id="webview-hardening">`:
1. `html,body{overscroll-behavior:none}` — отключение резинового скролла и pull-to-refresh в WebView.
2. Safe-area отступы под вырез экрана iPhone (`env(safe-area-inset-top)`, `env(safe-area-inset-right)`, `env(safe-area-inset-bottom)`, `env(safe-area-inset-left)`) для `.topbar` и `.wrap` так, чтобы при `0px` в обычном браузере отступы оставались прежними.
3. `-webkit-user-select:none;user-select:none;-webkit-touch-callout:none` строго для интерактивных элементов управления (`.dpad,.dpad *,.camera-controls,.camera-controls *,.nav button,.iconbtn`), чтобы при удержании на iOS/Android не выделялся текст и не всплывало контекстное меню.

### Шаг 3. Компактный Zero-Bundler мост перед `</body>`
1. Подключить опциональный классический скрипт `<script src="./tauri-bridge.js"></script>` (для Tauri v2 IIFE-моста плагинов `dialog` и `fs`) и сразу за ним компактный `<script id="native-bridge">`:
2. При старте в Capacitor (`window.Capacitor?.isNativePlatform?.()`): безопасно вызвать `KeepAwake?.keepAwake?.()` и `SplashScreen?.hide?.()` при наличии плагинов.
3. Перехватить `exportSave` и `importSave`, сохранив ссылки на оригинальные браузерные функции:
   - **Capacitor (`window.Capacitor?.isNativePlatform?.()`):**
     - Экспорт: запись JSON через `window.Capacitor.Plugins.Filesystem.writeFile({ path: 'codex5d-progress.json', data: JSON.stringify(state, null, 2), directory: 'CACHE', encoding: 'utf8' })`, затем вызов `window.Capacitor.Plugins.Share.share({ title: 'Пирамида права', url: res.uri })` и `toast(...)`.
     - Импорт: штатный браузерный `<input type="file" accept=".json,application/json">` (оригинальная `importSave`).
   - **Tauri v2 (`window.__TAURI__` и `window.__PYRAMID_TAURI__`):**
     - Экспорт: вызов `await window.__PYRAMID_TAURI__.saveJson('codex5d-progress.json', JSON.stringify(state, null, 2))` и показ `toast(...)` при сохранении.
     - Импорт: вызов `await window.__PYRAMID_TAURI__.openJson()`, проверка через штатную `valid(JSON.parse(raw))`, подтверждение `confirm(...)` и применение `state = v; save(); closeModal(); home(); toast('Прогресс восстановлен')`.
   - **Браузер:** вызов оригинальных `exportSave()` и `importSave()` без изменений.

### Шаг 4. Верификация
- Проверить синтаксис добавленного JS через `node --check`.
- Проверить через `diff -u backup/index.html game-core/index.html`, что изменения внесены исключительно перед `</head>` и перед `</body>`.
