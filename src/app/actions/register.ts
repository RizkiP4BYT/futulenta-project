'use server'

import { PrismaClient } from "@prisma/client"
import bcrypt from "bcryptjs"
import { redirect } from "next/navigation"

// --- FIX: SINGLETON PATTERN AGAR TIDAK ERROR "NON-EMPTY" ---
const globalForPrisma = globalThis as unknown as { prisma: PrismaClient }
const prisma = globalForPrisma.prisma || new PrismaClient({
  // Kasih log biar Prisma v7 tidak menganggap constructor ini kosong (Fix Error Abang)
  log: process.env.NODE_ENV === "development" ? ["query", "error", "warn"] : ["error"],
})
if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma

export async function registerStudent(formData: FormData) {
  const name = formData.get("name") as string
  const email = formData.get("email") as string
  const password = formData.get("password") as string

  // Validasi Dasar
  if (!email || !password || !name) {
    return { error: "Semua data wajib diisi!" }
  }

  if (password.length < 8) {
    return { error: "Kata sandi minimal 8 karakter." }
  }

  try {
    // 1. Cek apakah email sudah terdaftar
    const existingUser = await prisma.user.findUnique({ 
      where: { email } 
    })

    if (existingUser) {
      return { error: "Email sudah digunakan, silakan gunakan email lain." }
    }

    // 2. Hash Password
    const hashedPassword = await bcrypt.hash(password, 10)

    // 3. Buat User Baru di Database
    await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        role: "SISWA", // Hardcode role
        hasCompletedOnboarding: false, // Pastikan defaultnya false
        onboardingSchool: "Sekolah Belum Diatur"
      }
    })

  } catch (error) {
    console.error("Register Error:", error)
    return { error: "Terjadi kesalahan sistem saat mendaftar." }
  }

  // 4. Redirect ke halaman login setelah sukses
  // PENTING: Redirect harus di luar block try-catch jika menggunakan Next.js
  redirect("/student/onboarding")
}