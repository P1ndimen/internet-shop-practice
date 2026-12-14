const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');
const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash('Admin123!', 10);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@shop.com' },
    update: {},
    create: {
      email: 'admin@shop.com',
      passwordHash,
      name: 'Admin',
      role: 'ADMIN',
    },
  });

  const categories = await Promise.all([
    prisma.category.upsert({ where: { name: 'Электроника' }, update: {}, create: { name: 'Электроника' } }),
    prisma.category.upsert({ where: { name: 'Одежда' }, update: {}, create: { name: 'Одежда' } }),
    prisma.category.upsert({ where: { name: 'Книги' }, update: {}, create: { name: 'Книги' } }),
  ]);

  await prisma.product.createMany({
    data: [
      { name: 'iPhone 15', description: 'Смартфон', price: 999.99, stock: 10, categoryId: categories[0].id },
      { name: 'Футболка', description: 'Красная футболка', price: 49.99, stock: 50, categoryId: categories[1].id },
      { name: 'Clean Code', description: 'Книга по программированию', price: 29.99, stock: 20, categoryId: categories[2].id },
    ],
    skipDuplicates: true,
  });

  console.log('Seed completed');
}

main()
  .catch(e => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
