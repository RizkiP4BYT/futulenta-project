'use server'

import { signIn } from "@/app/lib/auth"
import { AuthError } from "next-auth"

// Login Khusus Siswa
export async function loginStudent(formData: FormData) {
  try {
    // Auth.js v5 otomatis menangani redirect jika properti ini diisi
    await signIn('credentials', {
      email: formData.get('email'),
      password: formData.get('password'),
      redirectTo: "/student/dashboard", 
    })
  } catch (error) {
    if (error instanceof AuthError) {
      switch (error.type) {
        case 'CredentialsSignin': return { error: 'Email atau password salah!' }
        default: return { error: 'Terjadi kesalahan server.' }
      }
    }
    throw error
  }
}

// Login Khusus Admin Sekolah
export async function loginSchool(formData: FormData) {
  try {
    await signIn('credentials', {
      email: formData.get('email'),
      password: formData.get('password'),
      redirectTo: "/school/dashboard", // Sesuaikan rute admin
    })
  } catch (error) {
    if (error instanceof AuthError) {
      switch (error.type) {
        case 'CredentialsSignin': return { error: 'Email atau password salah!' }
        default: return { error: 'Terjadi kesalahan server.' }
      }
    }
    throw error
  }
}

// --- TAMBAHAN UNTUK GOOGLE ---
export async function loginGoogle() {
  // Untuk Google, biasanya langsung redirect ke dashboard student
  // Middleware nanti yang akan ngecek apakah dia perlu ke onboarding atau tidak
  await signIn("google", { redirectTo: "/student/dashboard" })
}