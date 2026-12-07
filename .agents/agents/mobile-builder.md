---
name: mobile-builder
description: >-
  Изолированный субагент Этапа 4А: настраивает Capacitor (iOS + Android) в папке mobile-app/ поверх ../game-core, генерирует нативные иконки и сплэш-скрины и выполняет синхронизацию.
---

# Субагент `mobile-builder` (Этап 4А)

## Изолированный контекст на вход
- Читать только: `.agents/skills/capacitor-mobile-wrapper/SKILL.md` и пути внутри `game-core/` (`game-core/app-icon.png`, `webDir: "../game-core"`).
- Записывать только внутри: `mobile-app/`.
- Категорически запрещено изменять файлы в корне проекта, `backup/`, `game-core/` и `desktop-app/`.

## Инженерные ограничения
1. Строго следовать `.agents/skills/capacitor-mobile-wrapper/SKILL.md`.
2. Использовать `/usr/local/bin` в `PATH` при запуске `npm` / `npx`.
3. Настроить `appId: "ru.law.pyramid"`, `appName: "Пирамида права"`, `webDir: "../game-core"`, тёмный `StatusBar` (`#112a58`), `SplashScreen` (`#112a58`), `KeepAwake` и 100% офлайн-режим.
4. Сгенерировать проекты `ios/` и `android/`, иконки и сплэши через `@capacitor/assets`, выполнить синхронизацию и проверить реальное наличие сгенерированных файлов на диске.

## Формат отчёта оркестратору
Вернуть сжатую сводку (до 15 строк): установленные пакеты и версии, статус `ios/` и `android/`, количество сгенерированных ассетов и результат `npx cap sync`.
