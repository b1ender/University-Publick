---
name: tauri-desktop-wrapper
description: >-
  Упаковка единого ядра ../game-core в десктопное офлайн-приложение Tauri v2 (Windows, macOS, Linux) в папке desktop-app/, сборка Zero-Bundler моста tauri-bridge.js, генерация иконок и настройка GitHub Actions.
---

# Tauri v2 Desktop Wrapper (Windows + macOS + Linux)

## Границы работы
- Работать в `desktop-app/`, `.github/workflows/build-desktop.yml` и собрать единый микро-мост `game-core/tauri-bridge.js`.
- Не подключать Vite/Webpack к `game-core/index.html` (`frontendDist: "../game-core"`).

## Алгоритм выполнения

### Шаг 1. NPM-пакеты и проверка API плагинов Tauri v2
1. Создать `desktop-app/package.json` и установить `@tauri-apps/cli`, `@tauri-apps/api`, `@tauri-apps/plugin-dialog`, `@tauri-apps/plugin-fs` и `esbuild`.
2. Прочитать реальные экспорты установленных `node_modules/@tauri-apps/plugin-dialog` и `node_modules/@tauri-apps/plugin-fs` (не выдумывать имена методов и IPC-команд).

### Шаг 2. Сборка компактного моста `game-core/tauri-bridge.js`
1. Написать крошечный входной файл в `desktop-app/bridge-src/index.js`, импортирующий проверенные `save`, `open` из `@tauri-apps/plugin-dialog` и `writeTextFile`, `readTextFile` из `@tauri-apps/plugin-fs`.
2. Экспортировать `window.__PYRAMID_TAURI__ = { saveJson(defaultName, content), openJson() }` (только при наличии `window.__TAURI_INTERNALS__` / `window.__TAURI__`).
3. Собрать его через `npx esbuild` в формат `iife` (минифицированный/компактный однофайловый `../game-core/tauri-bridge.js`).

### Шаг 3. Конфигурация Rust и Tauri v2 (`desktop-app/src-tauri/`)
1. `tauri.conf.json`:
   - `productName`: `"Пирамида права"`, `version`: `"1.0.0"`, `identifier`: `"ru.law.pyramid"`
   - `build`: `{ "frontendDist": "../game-core" }`
   - `app.withGlobalTauri`: `true`
   - `app.windows`: `[{ "title": "Пирамида права (общая часть)", "width": 1280, "height": 820, "minWidth": 900, "minHeight": 640, "resizable": true }]`
   - `app.security.csp`: `"default-src 'self' 'unsafe-inline' 'unsafe-eval' data: blob:; connect-src 'none' ipc: http://ipc.localhost;"` (либо точный офлайн-CSP Tauri v2, блокирующий внешний интернет, но не ломающий внутренний IPC Tauri v2 на Windows/Linux/macOS — сверить с документацией установленной версии `@tauri-apps/cli`).
2. `Cargo.toml`, `build.rs`, `src/main.rs`, `src/lib.rs`: подключить `tauri` v2, `tauri-plugin-dialog = "2"`, `tauri-plugin-fs = "2"` (`.plugin(tauri_plugin_dialog::init())` и `.plugin(tauri_plugin_fs::init())`).
3. `capabilities/default.json`: проверить названия разрешений в `node_modules/@tauri-apps/plugin-dialog` и `plugin-fs` и включить `"core:default"`, `"dialog:default"`, `"fs:default"`, `"fs:allow-write-text-file"`, `"fs:allow-read-text-file"`.

### Шаг 4. Десктопные иконки и облачная кросс-сборка
1. Сгенерировать все нативные иконки (`icon.icns`, `icon.ico`, `32x32.png`, `128x128.png` и др.):
   `npx tauri icon ../game-core/app-icon.png`
2. Создать `.github/workflows/build-desktop.yml` для автоматической матричной сборки под `windows-latest` (`.exe`/`.msi`), `macos-latest` (`.dmg`/`.app`, универсальный или `aarch64`/`x86_64`) и `ubuntu-22.04` (`.AppImage`/`.deb`, с установкой системных пакетов `libwebkit2gtk-4.1-dev` и др., требуемых Tauri v2), включая шаг `npm ci` и пересборку `tauri-bridge.js` перед `tauri-apps/tauri-action@v0`.
