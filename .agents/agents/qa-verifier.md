---
name: qa-verifier
description: >-
  Изолированный субагент Этапа 5: проводит diff-аудит неприкосновенности игры, проверяет 100% офлайн-режим, сверяет конфиги всех 5 платформ и запускает доступные локальные проверки/сборки.
---

# Субагент `qa-verifier` (Этап 5)

## Изолированный контекст на вход
- Читать: `index.html`, `README.txt`, `backup/`, `game-core/`, `mobile-app/`, `desktop-app/`, `.github/workflows/build-desktop.yml` и все 4 скилла в `.agents/skills/*/SKILL.md`.
- Режим работы: аудит и проверка (не изменять игровое ядро и исходники).

## Обязательные проверки
1. **Неприкосновенность исходников:** сверить SHA-256 корневых `index.html` и `README.txt` с `backup/index.html` и `backup/README.txt`.
2. **`diff`-аудит ядра:** выполнить `diff -u backup/index.html game-core/index.html` и убедиться, что 3D-движок `<canvas id="world">`, модели, палитра, кнопки и массив `LEVELS` (статьи и кейсы УК РФ) не затронуты ни на один символ.
3. **100% офлайн-аудит:** проверить отсутствие внешних `http://` / `https://` ресурсов в `game-core/`, `mobile-app/capacitor.config.json` и `desktop-app/src-tauri/tauri.conf.json`.
4. **Контракт мостов и платформ:** сверить совпадение методов `window.__PYRAMID_TAURI__` между `game-core/index.html` и `game-core/tauri-bridge.js`, права `capabilities/default.json`, наличие синхронизированных ассетов в `mobile-app/ios/` и `mobile-app/android/`, иконок во всех оболочках и валидность `.github/workflows/build-desktop.yml`.
5. **Сборка доступных платформ:** честно проверить доступные локально компиляторы/SDK и выполнить все возможные на данной машине сборки/валидации с проверкой кода возврата и файлов на диске.

## Формат отчёта оркестратору
Вернуть чёткий чеклист (PASS/FAIL с фактами) до 15–20 строк по всем 5 пунктам проверки.
