import { PrismaClient } from '@prisma/client';
import { hash } from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('Start seeding...');

  // Create admin user
  const adminPassword = await hash('admin123', 12);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@fireguard.com' },
    update: {},
    create: {
      email: 'admin@fireguard.com',
      name: 'Admin User',
      hashedPassword: adminPassword,
      role: 'ADMIN',
      emailVerified: new Date(),
    },
  });
  console.log(`Created admin user: ${admin.email}`);

  // Create manager user
  const managerPassword = await hash('manager123', 12);
  const manager = await prisma.user.upsert({
    where: { email: 'manager@fireguard.com' },
    update: {},
    create: {
      email: 'manager@fireguard.com',
      name: 'Manager User',
      hashedPassword: managerPassword,
      role: 'MANAGER',
      emailVerified: new Date(),
    },
  });
  console.log(`Created manager user: ${manager.email}`);

  // Create regular user
  const userPassword = await hash('user123', 12);
  const user = await prisma.user.upsert({
    where: { email: 'user@fireguard.com' },
    update: {},
    create: {
      email: 'user@fireguard.com',
      name: 'Regular User',
      hashedPassword: userPassword,
      role: 'USER',
      emailVerified: new Date(),
    },
  });
  console.log(`Created regular user: ${user.email}`);

  // Create sample facilities
  const facility1 = await prisma.facility.create({
    data: {
      name: '서울 본사 빌딩',
      address: '서울특별시 강남구 테헤란로 123',
      type: '업무시설',
      description: '본사 사옥',
    },
  });
  console.log(`Created facility: ${facility1.name}`);

  const facility2 = await prisma.facility.create({
    data: {
      name: '부산 지점',
      address: '부산광역시 해운대구 센텀중앙로 456',
      type: '업무시설',
      description: '부산 지역 사무소',
    },
  });
  console.log(`Created facility: ${facility2.name}`);

  // Create sample equipment
  const equipment1 = await prisma.equipment.create({
    data: {
      facilityId: facility1.id,
      name: '소화기 A-101',
      type: '소화기',
      manufacturer: '한국소방',
      model: 'ABC-3.3kg',
      serialNumber: 'KS-2023-001',
      installDate: new Date('2023-01-15'),
    },
  });
  console.log(`Created equipment: ${equipment1.name}`);

  const equipment2 = await prisma.equipment.create({
    data: {
      facilityId: facility1.id,
      name: '스프링클러 시스템 B-201',
      type: '스프링클러',
      manufacturer: '안전소방',
      model: 'SPK-100',
      serialNumber: 'AS-2023-101',
      installDate: new Date('2023-02-20'),
    },
  });
  console.log(`Created equipment: ${equipment2.name}`);

  // Create sample inspection
  const inspection1 = await prisma.inspection.create({
    data: {
      facilityId: facility1.id,
      inspectorId: manager.id,
      scheduledDate: new Date('2024-01-15'),
      status: 'SCHEDULED',
      notes: '정기 소방점검',
    },
  });
  console.log(`Created inspection for facility: ${facility1.name}`);

  console.log('Seeding finished.');
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
