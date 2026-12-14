# Checklist деплоя

## Render
- [ ] Создать Web Service
- [ ] Подключить PostgreSQL
- [ ] Добавить DATABASE_URL и JWT_SECRET
- [ ] Build: npm install && npx prisma generate && npx prisma migrate deploy
- [ ] Start: npm start
- [ ] После деплоя запустить seed

## Ubuntu
- [ ] Установить Node.js, Nginx, PostgreSQL
- [ ] Клонировать репозиторий
- [ ] Настроить .env
- [ ] systemd unit
- [ ] Nginx reverse proxy
- [ ] prisma migrate deploy && seed
