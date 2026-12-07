---
name: capacitor-mobile-wrapper
description: >-
  Упаковка единого ядра ../game-core в нативное офлайн-приложение Capacitor (iOS + Android) в папке mobile-app/ с генерацией иконок, сплэш-скринов и синхронизацией платформ.
---

# Capacitor Mobile Wrapper (iOS + Android)

## Границы работы
- Работать строго внутри `mobile-app/`, используя `../game-core` только на чтение (`webDir: "../game-core"` и чтение `../game-core/app-icon.png`).
- Не копировать и не дублировать `index.html` внутрь исходников `mobile-app/` вручную — этим управляет `npx cap sync` / `npx cap copy`.

## Алгоритм выполнения

### Шаг 1. Инициализация и установка пакетов
1. Создать `mobile-app/package.json` и установить совместимые версии официальных пакетов:
   - `@capacitor/core`, `@capacitor/cli`, `@capacitor/ios`, `@capacitor/android`
   - `@capacitor/status-bar`, `@capacitor/splash-screen`, `@capacitor/filesystem`, `@capacitor/share`
   - `@capacitor-community/keep-awake`
   - `@capacitor/assets` (в `devDependencies`)
2. Перед настройкой свериться с установленными версиями в `mobile-app/package.json` и `node_modules`.

### Шаг 2. Конфигурация `mobile-app/capacitor.config.json`
Настроить строго офлайн-конфигурацию (без внешних `server.url`):
- `appId`: `"ru.law.pyramid"`
- `appName`: `"Пирамида права"`
- `webDir`: `"../game-core"`
- `backgroundColor`: `"#0c1a3f"`
- `plugins`:
  - `StatusBar`: `{ "style": "DARK", "backgroundColor": "#112a58", "overlaysWebView": false }`
  - `SplashScreen`: `{ "backgroundColor": "#112a58", "launchShowDuration": 1200, "launchAutoHide": true, "showSpinner": false }`

### Шаг 3. Платформы, ассеты и синхронизация
1. Выполнить `npx cap add ios` и `npx cap add android`.
2. Скопировать `../game-core/app-icon.png` в `mobile-app/assets/logo.png` (проверить ожидаемые имена файлов установленной версии `@capacitor/assets` через `--help`).
3. Сгенерировать все нативные иконки и сплэш-скрины:
   `npx capacitor-assets generate --iconBackgroundColor '#0c1a3f' --splashBackgroundColor '#112a58'`
4. Выполнить `npx cap sync` (если на хосте не установлен CocoaPods `pod`, убедиться, что `npx cap sync android` и `npx cap copy ios` завершились с кодом `0` и веб-ядро доставлено в `android/app/src/main/assets/public/` и `ios/App/App/public/`).
