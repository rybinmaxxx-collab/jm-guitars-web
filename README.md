# JM Guitars

Проект Next.js App Router для мастерской электрогитар. Главная собрана из компонентов выбранного комплекта WEI. Маршрут `/configurator` выделен для будущего конфигуратора.

## Запуск

Требуется Node.js 24 LTS. Выполните команды из папки проекта.

```bash
npm ci
npm run dev
```

Сайт откроется по адресу [http://localhost:3000](http://localhost:3000).

```bash
npm run typecheck
npm run build
npm run start
```

`dev` и `build` явно используют Turbopack. Для проверок Playwright нужна готовая production-сборка.

```bash
npx playwright install chromium --only-shell
npm test
```

Playwright запускает собственный сервер на порту 3100. Для проверки экрана A укажите абсолютный путь к `reference/hero-comparison.html` из распакованного архива в переменной `JM_WEI_REFERENCE`. Установите `JM_CAPTURE=1`, чтобы сохранить снимки в `docs/screenshots`.

## Структура

| Каталог | Назначение |
|---|---|
| `src/app` | Маршруты, корневой layout и метаданные |
| `src/sections`, `src/components` | Секции главной и общие UI-компоненты |
| `src/features/enquiry` | Пять шагов формы, валидация, сводка, скачивание TXT и буфер обмена |
| `src/features/configurator` | Точка расширения для будущего конфигуратора |
| `src/content` | Навигация, подписи, FAQ и записи медиа |
| `src/styles`, `src/motion` | Токены Tailwind, стили эталонов и адаптированные таймлайны |
| `public/media` | Исходная иллюстрация и каталог для будущих фотографий |
| `tests`, `docs`, `licenses` | Playwright, материалы приёмки и лицензии |

Чтобы наполнить портфолио и мастерскую, поместите фотографии JM в `public/media` и задайте их размеры, подписи и пути в `src/content/media.ts`. Галерея берёт обложку из `cover` и циклический просмотр из `details`.

## Размещение на Vercel

Импортируйте папку проекта как корень, выберите пресет Next.js и Node.js 24.x. Установку можно оставить платформе или задать `npm ci`. Команда сборки — `npm run build`. Для этого каркаса не требуются переменные окружения, база данных или внешняя служба отправки формы. Пока сайт наполняется, для обеих страниц задан `noindex`. [Next.js на Vercel](https://vercel.com/docs/frameworks/full-stack/nextjs), [Node.js 24 на Vercel](https://vercel.com/changelog/node-js-24-lts-is-now-generally-available-for-builds-and-functions).

[Отчёт о приёмке](docs/verification.md) · [Скриншоты](docs/screenshots)

