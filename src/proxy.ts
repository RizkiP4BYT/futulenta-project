import NextAuth from "next-auth"
import { getToken } from "next-auth/jwt"
import { authConfig } from "@/app/lib/auth.config"
import { NextResponse } from "next/server"

const { auth } = NextAuth(authConfig)

export default auth(async (req) => {
  const { nextUrl } = req
  const pathname = nextUrl.pathname

  // 1. AMBIL TOKEN SECARA MANUAL
  // Pastikan AUTH_SECRET ada di .env
  const token = await getToken({ 
    req, 
    secret: process.env.AUTH_SECRET,
    secureCookie: process.env.NODE_ENV === "production"
  })

  const isLoggedIn = !!token
  
  // Ambil data dari token (kasih default biar gak error undefined)
  // @ts-ignore
  const userRole = token?.role || "SISWA"
  // @ts-ignore
  const hasCompletedOnboarding = token?.hasCompletedOnboarding || false

  // --- 2. DEFINISI RUTE ---
  const isAuthRoute = 
    pathname.startsWith('/login') || 
    pathname.startsWith('/register') || 
    pathname.startsWith('/student/login') || 
    pathname.startsWith('/student/register')

  const isStudentRoute = pathname.startsWith('/student') && !isAuthRoute
  const isOnboardingPage = pathname === '/student/onboarding'
  const isAdminRoute = pathname.startsWith('/admin')

  // --- 3. LOGIC: REDIRECT JIKA SUDAH LOGIN (Coba akses halaman Login/Register) ---
  // User yang sudah login dilarang masuk ke halaman login lagi
  if (isLoggedIn && isAuthRoute) {
    if (userRole === "ADMIN") {
      return NextResponse.redirect(new URL('/admin/dashboard', nextUrl))
    }
    // Jika Siswa
    if (!hasCompletedOnboarding) {
      return NextResponse.redirect(new URL('/student/onboarding', nextUrl))
    }
    return NextResponse.redirect(new URL('/student/dashboard', nextUrl))
  }

  // --- 4. LOGIC: REDIRECT JIKA BELUM LOGIN (Guest coba akses halaman Protected) ---
  if (!isLoggedIn) {
    // Kalau mau masuk rute student atau admin tapi belum login
    if (isStudentRoute || isAdminRoute) {
      const loginUrl = new URL('/student/login', nextUrl)
      // Tambah callbackUrl biar user balik lagi setelah login
      loginUrl.searchParams.set('callbackUrl', nextUrl.pathname)
      return NextResponse.redirect(loginUrl)
    }
    // Halaman public boleh diakses
    return NextResponse.next()
  }

  // --- 5. LOGIC: PENGECEKAN KHUSUS ROLE & ONBOARDING ---
  
  // A. Proteksi Rute Admin (Siswa dilarang masuk)
  if (isLoggedIn && userRole !== "ADMIN" && isAdminRoute) {
    return NextResponse.redirect(new URL('/student/dashboard', nextUrl))
  }

  // B. Proteksi Rute Siswa
  if (isLoggedIn && userRole === "SISWA") {
    
    // KASUS: Belum Onboarding -> Paksa ke /student/onboarding
    // (Jika mengakses rute student APAPUN selain halaman onboarding itu sendiri)
    if (!hasCompletedOnboarding && isStudentRoute && !isOnboardingPage) {
      return NextResponse.redirect(new URL('/student/onboarding', nextUrl))
    }

    // KASUS: Sudah Onboarding -> Tendang balik jika coba buka /student/onboarding
    if (hasCompletedOnboarding && isOnboardingPage) {
      return NextResponse.redirect(new URL('/student/dashboard', nextUrl))
    }
  }

  return NextResponse.next()
})

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"]
}