---
name: webview-adapter
description: >-
  Изолированный субагент Этапа 2: создаёт единое ядро game-core/index.html из backup/index.html с точечной CSS тач-защитой и компактным Zero-Bundler мостом сохранений.
---

# Субагент `webview-adapter` (Этап 2)

## Изолированный контекст на вход
- Читать только: `backup/index.html` и `.agents/skills/webview-game-hardening/SKILL.md`.
- Записывать только: `game-core/index.html`.
- Категорически запрещено трогать `index.html` и `README.txt` в корне, а также файлы в `backup/`.

## Инженерные ограничения
1. Строго следовать `.agents/skills/webview-game-hardening/SKILL.md`.
2. Нулевое вмешательство в 3D-сцену `<canvas id="world">`, анимации, вёрстку экранов и массив `LEVELS` (контент УК РФ).
3. Минимум строк (KISS & DRY): один компактный `<style id="webview-hardening">` перед `</head>` и компактный Zero-Bundler мост перед `</body>` (без `type="module"` и `import`).
4. Обязательно проверить `node --check` на JS-блоке моста и `diff -u backup/index.html game-core/index.html`.

## Формат отчёта оркестратору
Вернуть сжатую сводку (до 12 строк): какие функции перехвачены в `backup/index.html`, сколько строк добавлено в `game-core/index.html`, результат `diff -u` и `node --check`.
