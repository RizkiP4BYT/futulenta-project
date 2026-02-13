'use server'

import { auth } from "@/auth";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { PrismaClient } from "@prisma/client"

const globalForPrisma = globalThis as unknown as { prisma: PrismaClient }
const prisma = globalForPrisma.prisma || new PrismaClient({
  // Kasih log biar Prisma v7 tidak menganggap constructor ini kosong (Fix Error Abang)
  log: process.env.NODE_ENV === "development" ? ["query", "error", "warn"] : ["error"],
})
if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma

export async function getOnboardingOptions() {
  try {
    const schools = await prisma.school.findMany({ select: { id: true, name: true } });
    const classes = await prisma.class.findMany({ select: { id: true, name: true, schoolId: true } });
    
    return {
      schools: schools.map(s => ({ id: s.id, name: s.name })),
      classes: classes.map(c => ({ id: c.id, name: c.name, schoolId: c.schoolId }))
    };
  } catch (error) {
    return { schools: [], classes: [] };
  }
}

export async function submitOnboardingAction(data: {
  fullName: string,
  birthDate: string,
  schoolId: string,
  classId: string,
  achievements: string[],
  goals: string[]
}) {
  const session = await auth();
  if (!session?.user?.id) return { error: "Unauthorized" };

  try {
    await prisma.user.update({
      where: { id: session.user.id },
      data: {
        name: data.fullName,
        birthDate: data.birthDate,
        schoolId: data.schoolId,
        classId: data.classId,
        achievements: data.achievements,
        goals: data.goals,
        hasCompletedOnboarding: true,
      },
    });

    revalidatePath("/", "layout");
    return { success: true };
  } catch (error) {
    return { error: "Gagal menyimpan data." };
  }
}