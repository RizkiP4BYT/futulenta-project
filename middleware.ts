import NextAuth from "next-auth"
import { authConfig } from "@/auth.config"
import { NextResponse } from "next/server"

const { auth } = NextAuth(authConfig)

export default auth((req) => {
  const { nextUrl } = req
  const isLoggedIn = !!req.auth
  const pathname = nextUrl.pathname

  // @ts-ignore
  const userRole = req.auth?.user?.role || "SISWA"
  // @ts-ignore
  const hasCompletedOnboarding = req.auth?.user?.hasCompletedOnboarding || false

  // --- 1. DEFINISI RUTE ---
  const isAuthRoute = 
    pathname.startsWith('/login') || 
    pathname.startsWith('/register') || 
    pathname.startsWith('/student/login') || 
    pathname.startsWith('/student/register')

  const isStudentRoute = pathname.startsWith('/student') && !isAuthRoute
  const isOnboardingPage = pathname === '/student/onboarding'

  // --- 2. LOGIKA PROTEKSI ---

  // KASUS A: Jika user sudah LOGIN dan mencoba akses halaman LOGIN/REGISTER (isAuthRoute)
  if (isLoggedIn && isAuthRoute) {
    if (userRole === "ADMIN") {
      return NextResponse.redirect(new URL('/admin/dashboard', nextUrl))
    }
    // Jika siswa, cek apakah sudah onboarding atau belum
    if (!hasCompletedOnboarding) {
      return NextResponse.redirect(new URL('/student/onboarding', nextUrl))
    }
    return NextResponse.redirect(new URL('/student/dashboard', nextUrl))
  }

  // KASUS B: Jika user BELUM LOGIN (Guest) dan mencoba akses rute terproteksi
  if (!isLoggedIn) {
    if (isStudentRoute || pathname.startsWith('/admin')) {
      return NextResponse.redirect(new URL('/student/login', nextUrl))
    }
    return NextResponse.next()
  }

  // KASUS C: Jika user adalah SISWA yang sudah login
  if (userRole === "SISWA") {
    // 1. Jika BELUM onboarding dan mencoba masuk ke rute student (termasuk dashboard)
    // tapi bukan sedang di halaman onboarding itu sendiri.
    if (!hasCompletedOnboarding && isStudentRoute && !isOnboardingPage) {
      return NextResponse.redirect(new URL('/student/onboarding', nextUrl))
    }

    // 2. Jika SUDAH onboarding tapi mencoba iseng balik ke halaman onboarding lagi
    if (hasCompletedOnboarding && isOnboardingPage) {
      return NextResponse.redirect(new URL('/student/dashboard', nextUrl))
    }
  }

  return NextResponse.next()
})

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
}