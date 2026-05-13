import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient({
  datasources: {
    db: { url: process.env.AUTH_DATABASE_URL || 'postgresql://postgres:postgres@localhost:5432/auth_db' },
  },
});

async function seed() {
  console.log('🌱 Starting seed...');

  await prisma.$connect();

  const adminPassword = await bcrypt.hash('admin123', 10);
  const operatorPassword = await bcrypt.hash('operator123', 10);

  const admin = await prisma.user.upsert({
    where: { email: 'admin@traffic.com' },
    update: {},
    create: { fullname: 'System Admin', email: 'admin@traffic.com', password: adminPassword, role: 'ADMIN' },
  });

  const operator = await prisma.user.upsert({
    where: { email: 'operator@traffic.com' },
    update: {},
    create: { fullname: 'Traffic Operator', email: 'operator@traffic.com', password: operatorPassword, role: 'OPERATOR' },
  });

  console.log('✅ Users created:', admin.email, operator.email);
  await prisma.$disconnect();

  console.log('✅ Seed completed!');
  console.log('\n📋 Credentials:');
  console.log('  Admin:    admin@traffic.com / admin123');
  console.log('  Operator: operator@traffic.com / operator123');
}

seed().catch(console.error);
