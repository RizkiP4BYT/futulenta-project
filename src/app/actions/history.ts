'use server';

import { auth } from "@/app/lib/auth";
import { prisma } from "@/app/lib/db";

export async function getAssessmentHistory() {
  const session = await auth();
  if (!session?.user?.id) return [];

  try {
    const history = await prisma.assessment.findMany({
      where: { userId: session.user.id },
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        createdAt: true,
        personality: true,
        iqScore: true,
        summary: true,
        careerMatches: true,
      }
    });
    return history;
  } catch (error) {
    console.error("Gagal ambil riwayat:", error);
    return [];
  }
}

// 2. Ambil Detail Tes Tertentu
export async function getAssessmentDetail(id: string) {
  const session = await auth();
  if (!session?.user?.id) return null;

  try {
    const detail = await prisma.assessment.findUnique({
      where: { 
        id: id,
        userId: session.user.id
      }
    });

    if (!detail) return null;

    return {
      ...detail,
      testData: {
        domains: [
          { label: "Logika", value: detail.iqScore || 0, color: "bg-blue-600" },
          { label: "Analisis", value: 75, color: "bg-purple-500" }, 
          { label: "Teknis", value: 80, color: "bg-cyan-500" }, 
        ]
      }
    };
  } catch (error) {
    console.error("Gagal ambil detail:", error);
    return null;
  }
}