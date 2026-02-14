'use server'

import { auth } from "@/app/lib/auth";
import { revalidatePath } from "next/cache";
import { prisma } from "../lib/db";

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