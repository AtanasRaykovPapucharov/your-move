# Ход на играта · Your Move

Книга-игра и курс по „Теория на игрите“ — Quasar 2 (Vite) + Vue 3 + Pinia + vue-i18n (БГ/EN) + three.js.
A bilingual gamebook and Game Theory course.

## Стартиране / Getting started
```bash
npm install
npm run dev      # http://localhost:9000
npm run build    # dist/spa
```

## Структура / Structure
- `src/content/ch1..ch8.js` — историята и курсът (двуезично): story, theory, quiz, task, lab, branch, end, ending nodes
- `src/stores/game.js` — Pinia: прогрес, статистики, флагове, тестове, постижения (localStorage)
- `src/stores/settings.js` — език (bg/en), тема (само светла/тъмна), размер на текста, анимации
- `src/illustrations/` — ръчно рисувани SVG илюстрации в мастилен стил (герои + 13 сцени) за сюжета; светла тема = черно мастило, тъмна = тебешир. Преглед: `#/gallery`
- `src/three/` — 3D двигател само за учебни визуализации (матрици, равновесия, смесени стратегии, дървета, повторени игри, баланс, търгове, очаквана стойност)
- `src/components/labs/` — интерактивни лаборатории: равновесия на Наш, смесени стратегии, дърво на играта, турнир на Акселрод, баланс, търг на Викри
- `src/utils/gt.js` — алгоритми (чисти равновесия, доминиране, смесено 2×2, турнир)

## Node types
`story` (text + choices with `effects`/`set`/`req`), `theory`, `quiz`, `task` (numeric or option answer), `lab`, `branch` (conditional routing on stats/flags), `end` (chapter), `ending` (with conditional epilogue).
Text supports `@speaker|line` dialogue and `{name}`, `{game}`, `{booth}` placeholders.
