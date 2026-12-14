# Internet Shop Practice

Учебный проект по модулю ПМ 4.

**Студент:** Моисеев Кирилл Александрович  
**Группа:** 14 ТИС/24  
**Тема:** Разработка REST API интернет-магазина с клиентским приложением

## Содержимое

- `internet-shop-api/` — исходный код проекта (Node.js + Express + Prisma + PostgreSQL + клиент HTML/JS)
- `internet-shop-api/docs/REPORT.md` — краткий отчёт по практике
- Полный Word-отчёт доступен отдельно (скачать из чата)

## Запуск

```bash
cd internet-shop-api
cp .env.example .env
npm install
npx prisma generate
npx prisma migrate dev
npm run prisma:seed
npm run dev
```

Админ: admin@shop.com / Admin123!

Репозиторий публичный — можно делиться ссылкой в группе WhatsApp.
