import type { NextAuthConfig } from "next-auth"

export const authConfig = {
  pages: {
    signIn: '/student/login', // Default redirect kalau belum login
    error: '/student/login', // Kalau error login
  },
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;
      // Logic redirect detail udah kita handle di Middleware.ts
      // Disini return true aja biar middleware yang kerja
      return true; 
    },
  },
  providers: [], // Biarkan kosong disini, diisi di auth.ts
} satisfies NextAuthConfig