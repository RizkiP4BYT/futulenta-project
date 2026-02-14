'use server'

import { auth } from "@/app/lib/auth"
import { prisma } from "@/app/lib/db"

export async function getStudentDashboardData() {
  const session = await auth()
  if (!session?.user?.id) return null

  // Ambil user dengan relasi sekolah, kelas, dan assessment terbaru
  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    include: {
      school: true,
      class: true,
      assessments: {
        orderBy: { createdAt: 'desc' },
        take: 1
      }
    }
  })

  if (!user) return null

  const latestAssessment = user.assessments[0] || null

  return {
    user: {
      ...user,
      // Pastikan data array tidak null
      personality: user.personality || [],
      achievements: user.achievements || [],
      goals: user.goals || [],
    },
    latestAssessment,
    hasTested: !!latestAssessment // True jika ada data di tabel Assessment
  }
}