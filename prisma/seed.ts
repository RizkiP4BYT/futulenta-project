import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import { Pool } from 'pg'
import { PrismaPg } from '@prisma/adapter-pg'

const pool = new Pool({ connectionString: process.env.DATABASE_URL })
const adapter = new PrismaPg(pool)

const globalForPrisma = globalThis as unknown as { prisma: PrismaClient }
const prisma = globalForPrisma.prisma || new PrismaClient({
  log: process.env.NODE_ENV === "development" ? ["query", "error", "warn"] : ["error"],
  adapter
})
if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma

async function main() {
  console.log("--- Memulai Seeding ---");

  const school = await prisma.school.upsert({
    where: { name: "SMA Muhammadiyah 1 Palembang" },
    update: {},
    create: {
      name: "SMA Muhammadiyah 1 Palembang",
      address: "Jl. Balayudha, Palembang",
      logo: "https://placehold.co/512x512/EEE/31343C", 
    },
  });
  console.log(`✅ Sekolah dibuat: ${school.name}`);

  const classNames = [
    "X.1", "X.2"
  ];

  console.log("--- Membuat Kelas ---");
  for (const className of classNames) {
    await prisma.class.create({
      data: {
        name: className,
        schoolId: school.id,
        academicYear: "2025/2026",
      },
    });
  }
  console.log(`✅ ${classNames.length} Kelas berhasil ditambahkan.`);

  const hashedPassword = await bcrypt.hash("admin123", 10); 

  const admin = await prisma.user.upsert({
    where: { email: "admin@smamuh1.sch.id" },
    update: {},
    create: {
      name: "Admin SMA Muh 1",
      email: "admin@smamuh1.sch.id",
      password: hashedPassword,
      role: "ADMIN",
      schoolId: school.id, 
      isVerified: true,
      hasCompletedOnboarding: true,
    },
  });
  console.log(`✅ Akun Admin berhasil dibuat: ${admin.email}`);
  console.log("--- Seeding Selesai ---");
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