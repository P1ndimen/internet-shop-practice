# Internet Shop API

Учебный проект по модулю **ПМ 4. Разработка браузерных приложений**.

REST API интернет-магазина + клиентское приложение (HTML/CSS/JS).

## Стек

- **Backend:** Node.js (LTS), Express.js
- **БД:** PostgreSQL + Prisma ORM
- **Auth:** JWT + bcryptjs
- **Безопасность:** Helmet, CORS, Rate Limit, безопасная загрузка изображений
- **Тесты:** Jest (unit) + Supertest (integration)
- **CI:** GitHub Actions
- **Деплой:** Render (с PostgreSQL) и Ubuntu Server (systemd + Nginx)

## Структура проекта

```
src/
  routes/         # Express маршруты
  controllers/    # Обработчики запросов
  services/       # Бизнес-логика
  middleware/     # auth, upload, errorHandler
  utils/          # prisma, auth helpers
prisma/
  schema.prisma   # Модель данных
  seed.js         # Начальные данные
tests/            # Unit и integration тесты
public/           # Клиентское приложение + uploads
.github/workflows/ci.yml
```

## Быстрый старт (локально)

1. Клонировать репозиторий
2. Скопировать `.env.example` → `.env` и заполнить `DATABASE_URL`, `JWT_SECRET`
3. Установить зависимости: `npm install`
4. Сгенерировать клиент и применить миграции:
   ```bash
   npx prisma generate
   npx prisma migrate dev --name init
   npm run prisma:seed
   ```
5. Запустить: `npm run dev` (или `npm start`)
6. Открыть http://localhost:3000

Админ по умолчанию (после seed):
- Email: `admin@shop.com`
- Password: `Admin123!`

## Автор
Моисеев Кирилл Александрович
Группа 14 ТИС/24
ТОО «Колледж Хекслет», Алматы, 2026
