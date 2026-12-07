---
name: desktop-builder
description: >-
  Изолированный субагент Этапа 4Б: настраивает Tauri v2 в папке desktop-app/ поверх ../game-core, собирает микро-мост game-core/tauri-bridge.js, генерирует десктопные иконки и создаёт .github/workflows/build-desktop.yml.
---

# Субагент `desktop-builder` (Этап 4Б)

## Изолированный контекст на вход
- Читать только: `.agents/skills/tauri-desktop-wrapper/SKILL.md` и `game-core/app-icon.png` (плюс интерфейс вызова `window.__PYRAMID_TAURI__` в `game-core/index.html`).
- Записывать только: `desktop-app/`, `game-core/tauri-bridge.js` и `.github/workflows/build-desktop.yml`.
- Категорически запрещено изменять `game-core/index.html`, `mobile-app/`, `backup/` и исходники в корне проекта.

## Инженерные ограничения
1. Строго следовать `.agents/skills/tauri-desktop-wrapper/SKILL.md`.
2. Использовать `/usr/local/bin` в `PATH` при запуске `npm` / `npx`.
3. Проверить реальные экспорты `@tauri-apps/plugin-dialog` и `@tauri-apps/plugin-fs` в `node_modules` перед сборкой `game-core/tauri-bridge.js` через `esbuild`.
4. Настроить `tauri.conf.json` (`frontendDist: "../game-core"`, `withGlobalTauri: true`, окно `1280x820`, `min 900x640`, офлайн CSP), `Cargo.toml`, `src/lib.rs`, `capabilities/default.json` (`dialog` + `fs`).
5. Сгенерировать нативные иконки `npx tauri icon ../game-core/app-icon.png` и создать `.github/workflows/build-desktop.yml` для сборки Windows, macOS и Linux.

## Формат отчёта оркестратору
Вернуть сжатую сводку (до 15 строк): версии пакетов Tauri v2, размер и интерфейс `game-core/tauri-bridge.js`, список сгенерированных иконок в `src-tauri/icons/` и статус `.github/workflows/build-desktop.yml`.
