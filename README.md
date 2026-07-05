# Scene — Almaty concept store guide (demo)

Демо-сайт каталога-агрегатора независимых концепт-сторов Алматы: Grunge Space,
Sauvage Outlet, Intellect, Galerie 185. Витрина без бэкенда — все данные
замоканы в `src/data.js`, оплата и корзина не предусмотрены (CTA ведёт в
Instagram стора).

Дизайн — тёмная editorial-эстетика из Claude Design (scene-экспорт): Instrument
Serif italic + Archivo, чернильный `#0B0A09`, латунный акцент `#B4934F`, острые
углы, hairline-линии, градиентные плейсхолдеры фото в акценте каждого стора.

## Запуск

```bash
npm install
npm run dev      # http://localhost:5173
```

`npm test` — проверки данных и фильтров (Vitest), `npm run build` — прод-сборка.

## Стек и структура

React 19 · Vite · Tailwind CSS 4 (токены темы в `@theme`, `src/index.css`) ·
React Router 7.

- `/` — главная: hero, 4 стора, editorial «Selected»
- `/catalog` — все товары, фильтры (стор / категория / цена) и сортировка на клиенте
- `/store/:id` — профиль стора: обложка, описание, бренды, товары, editorial
- `/product/:id` — товар: галерея, размеры, описание, «More from this store»

RU/EN переключатель в шапке (заголовки/навигация остаются EN — так задумано в
дизайне); выбор языка сохраняется в localStorage. Дизайн-спека:
`docs/superpowers/specs/2026-07-06-scene-demo-site-design.md`.
