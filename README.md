# Операторская берлога

React/Vite фронтенд для операторов НПЗ: главная сводка, учет термометров и манометров, позиции установки, база знаний и авторизация.

## Backend

В режиме разработки Vite проксирует запросы с `/backend-api` на `http://127.0.0.1:8004`.

Погода и котировки загружаются через backend, где кешируются в Redis:

- `GET /api/weather/` - OpenWeather, кеш 2 часа
- `GET /api/markets/` - ExchangeRate + OilPrice, кеш 6 часов

Во фронтовом `.env.local` нужен только путь к backend proxy:

```bash
VITE_API_BASE_URL='/backend-api'
```

Фронт использует:

- `POST /users/token/` для JWT-авторизации
- `GET /api/weather/`
- `GET /api/markets/`
- `GET /subdivision/`
- `GET /territory/`
- `GET /brigade/`
- `GET /bta/`
- `GET /position/`
- `GET /thermometer/`
- `GET /manometer/`

API-клиент также содержит CRUD-методы для этих swagger-ресурсов: `list`, `retrieve`, `create`, `update`, `patch`, `destroy`.

Во фронтенде есть in-memory cache для данных страниц, чтобы переходы внутри SPA не показывали повторную загрузку:

- справочники и приборы - 5 минут
- погода - 2 часа
- котировки - 6 часов

## Запуск

```bash
npm install
npm run dev
```

## Сборка

```bash
npm run build
```
