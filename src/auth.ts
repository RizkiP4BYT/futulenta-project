import NextAuth from "next-auth"
import { authConfig } from "./auth.config"
import { PrismaAdapter } from "@auth/prisma-adapter"
import { PrismaClient } from "@prisma/client"
import Credentials from "next-auth/providers/credentials"
import Google from "next-auth/providers/google"
import bcrypt from "bcryptjs"
import { z } from "zod"
import { Pool } from 'pg'
import { PrismaPg } from '@prisma/adapter-pg'

const pool = new Pool({ connectionString: process.env.DATABASE_URL })
const adapter = new PrismaPg(pool)

// Setup Prisma Client (Singleton)
const globalForPrisma = globalThis as unknown as { prisma: PrismaClient }
const prisma = globalForPrisma.prisma || new PrismaClient({
  log: process.env.NODE_ENV === "development" ? ["query", "error", "warn"] : ["error"],
  adapter
})
if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma

// Schema Validasi Login
const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
})

export const { auth, handlers, signIn, signOut } = NextAuth({
  ...authConfig, // Gabungkan config dari auth.config.ts
  adapter: PrismaAdapter(prisma),
  session: { strategy: "jwt" },
  providers: [
    Google({
      clientId: process.env.AUTH_GOOGLE_ID,
      clientSecret: process.env.AUTH_GOOGLE_SECRET,
      allowDangerousEmailAccountLinking: true,
    }),
    Credentials({
      // LOGIC LOGIN DISINI
      async authorize(credentials) {
        const parsedCredentials = loginSchema.safeParse(credentials);

        if (parsedCredentials.success) {
          const { email, password } = parsedCredentials.data;

          // 1. Cari User di DB
          const user = await prisma.user.findUnique({ where: { email } });
          if (!user || !user.password) return null; // User ga ada atau login pake Google sebelumnya

          // 2. Cek Password
          const passwordsMatch = await bcrypt.compare(password, user.password);
          if (passwordsMatch) return user;
        }

        console.log("Invalid credentials");
        console.log(credentials)
        return null;
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.sub = user.id;
        // @ts-ignore
        token.role = user.role;
        // @ts-ignore
        token.hasCompletedOnboarding = user.hasCompletedOnboarding;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user && token.sub) {
        session.user.id = token.sub;
        // @ts-ignore
        session.user.role = token.role;
        // @ts-ignore
        session.user.hasCompletedOnboarding = token.hasCompletedOnboarding;
      }
      return session;
    },
  },
  secret: process.env.AUTH_SECRET
})