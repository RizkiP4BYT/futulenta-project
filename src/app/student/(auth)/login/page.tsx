'use client';

import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowLeft,
  Fingerprint,
  AlertCircle
} from 'lucide-react';
import Link from 'next/link';
import CustomCursor from '@/app/components/CustomCursor';
import { loginStudent, loginGoogle } from '@/app/actions/login';

// --- KOMPONEN: GOOGLE LOGO SVG ---
const GoogleLogo = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M23.52 12.29C23.52 11.43 23.44 10.63 23.3 9.86H12V14.51H18.46C18.18 15.99 17.33 17.24 16.06 18.09V21.05H19.93C22.2 18.96 23.52 15.89 23.52 12.29Z" fill="#4285F4" />
    <path d="M12 24C15.24 24 17.96 22.92 19.93 21.05L16.06 18.09C14.99 18.81 13.62 19.24 12 19.24C8.87 19.24 6.22 17.13 5.27 14.28H1.27V17.38C3.25 21.31 7.31 24 12 24Z" fill="#34A853" />
    <path d="M5.27 14.28C5.03 13.56 4.9 12.79 4.9 12C4.9 11.21 5.03 10.44 5.27 9.72V6.62H1.27C0.46 8.23 0 10.06 0 12C0 13.94 0.46 15.77 1.27 17.38L5.27 14.28Z" fill="#FBBC05" />
    <path d="M12 4.76C13.76 4.76 15.34 5.37 16.58 6.56L20.01 3.13C17.96 1.22 15.24 0 12 0C7.31 0 3.25 2.69 1.27 6.62L5.27 9.72C6.22 6.87 8.87 4.76 12 4.76Z" fill="#EA4335" />
  </svg>
);

// --- MAIN LOGIN PAGE ---
const LoginSiswa = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [greeting, setGreeting] = useState('Selamat Datang');
  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Set greeting berdasarkan jam
  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting('Selamat Pagi');
    else if (hour < 15) setGreeting('Selamat Siang');
    else if (hour < 18) setGreeting('Selamat Sore');
    else setGreeting('Selamat Malam');
  }, []);

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isLoading) return;

    setIsLoading(true);
    setErrorMessage('');

    const formData = new FormData(e.currentTarget);

    try {
      const result = await loginStudent(formData);

      if (result?.error) {
        setErrorMessage(result.error);
        setIsLoading(false);
      }
      // Jika sukses, Auth.js akan otomatis redirect via middleware ke dashboard/onboarding
    } catch (error) {
      // Redirect di NextAuth dianggap sebagai 'error' di client side, 
      // jadi biasanya kita biarkan isLoading tetap true jika tidak ada error eksplisit.
      console.error("Auth redirect or error:", error);
    }
  };

  // --- HANDLER LOGIN GOOGLE ---
  const handleGoogleLogin = async () => {
    if (isGoogleLoading) return;
    setIsGoogleLoading(true);
    try {
      await loginGoogle();
    } catch (error) {
      console.error("Google login failed:", error);
      setIsGoogleLoading(false);
    }
  };

return (
  <div className="min-h-screen bg-slate-50 relative font-sans overflow-hidden">
    <CustomCursor />

    {/* Main Container - Fullscreen Layout */}
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="w-full min-h-screen flex flex-col md:flex-row relative z-10"
    >

      {/* --- LEFT SIDE (VISUAL) --- */}
      <div className="hidden md:flex md:w-1/2 lg:w-[45%] bg-blue-600 relative p-12 lg:p-16 flex-col justify-between overflow-hidden text-white">
        {/* Background Patterns */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-indigo-700 opacity-100 z-0"></div>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 z-0"></div>

        {/* Floating Circle Animations */}
        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-20 right-10 w-32 h-32 bg-blue-400/30 rounded-full blur-2xl z-0"
        />
        <motion.div
          animate={{ y: [0, 30, 0], x: [0, -20, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-20 left-10 w-64 h-64 bg-cyan-400/20 rounded-full blur-3xl z-0"
        />

        {/* Header Brand */}
        <div className="relative z-10">
          <Link href="/" className="flex items-center gap-3 mb-2 w-fit">
            <div className="w-10 h-10 bg-white/80 rounded-xl flex items-center justify-center border border-white/20">
              <img src={"/logo.svg"} className='w-7 h-7' />
            </div>
            <span className="text-2xl font-bold tracking-tight">Futulenta</span>
          </Link>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/30 border border-blue-400/30 backdrop-blur-sm text-sm font-medium text-blue-100 mt-2">
            Portal Siswa
          </div>
        </div>

        {/* Center Visual/Quote */}
        <div className="relative z-10">
          {/* 3D Illustration Placeholder / Floating Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-3xl mb-8 max-w-sm shadow-2xl"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-cyan-400 to-blue-500 flex items-center justify-center shadow-lg border border-white/20">
                <Fingerprint size={24} className="text-white" />
              </div>
              <div>
                <h3 className="font-bold text-lg">Akses Personal</h3>
                <p className="text-blue-100 text-sm">Lacak progres belajarmu</p>
              </div>
            </div>
            {/* Simulated Progress Bar */}
            <div className="h-2 bg-black/20 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "75%" }}
                transition={{ duration: 1.5, delay: 0.5 }}
                className="h-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.8)]"
              />
            </div>
          </motion.div>

          <h2 className="text-4xl lg:text-5xl font-extrabold leading-tight mb-4">
            Mulai Petualangan <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-white">Masa Depanmu.</span>
          </h2>
          <p className="text-blue-100/80 leading-relaxed max-w-sm text-lg">
            Satu akun untuk melihat potensi dirimu dengan sistem berbasis AI.
          </p>
        </div>

        {/* Footer Text Left */}
        <div className="relative z-10 text-xs text-blue-200/60 font-medium tracking-wide">
          © 2026 FUTULENTA EDUCATION PLATFORM
        </div>
      </div>

      {/* --- RIGHT SIDE (FORM) --- */}
      <div className="w-full md:w-1/2 lg:w-[55%] flex flex-col justify-center bg-white relative">

        {/* Scrollable Content Container */}
        <div className="w-full h-full overflow-y-auto">
          <div className="min-h-full flex flex-col justify-center p-8 md:p-16 lg:p-24">

            <div className="max-w-md mx-auto w-full">

              {/* Back Button (Unified Desktop & Mobile) */}
              <Link href="/" className="inline-flex items-center gap-2 text-slate-400 hover:text-blue-600 transition-colors mb-8 text-sm font-medium group cursor-pointer">
                <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                Kembali ke Beranda
              </Link>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <h1 className="text-4xl font-extrabold text-slate-900 mb-2 tracking-tight">{greeting}, Sobat!</h1>
                <p className="text-slate-500 mb-10 text-lg">Silahkan masuk untuk melanjutkan.</p>
              </motion.div>
              <AnimatePresence>
                {errorMessage && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="mb-6 p-4 rounded-2xl bg-red-50 border border-red-100 flex items-center gap-3 text-red-600 text-sm font-bold shadow-sm"
                  >
                    <AlertCircle size={20} className="shrink-0" />
                    {errorMessage}
                  </motion.div>
                )}
              </AnimatePresence>
              {/* Google Login Button */}
              <button
                onClick={handleGoogleLogin}
                disabled={isGoogleLoading}
                className="w-full flex items-center justify-center gap-3 py-3.5 px-4 bg-white border border-slate-200 rounded-xl shadow-sm hover:shadow-md hover:border-blue-200 hover:bg-slate-50 transition-all duration-300 mb-8 group active:scale-[0.98]"
              >
                {isGoogleLoading ? (
                  <div className="w-5 h-5 border-2 border-slate-200 border-t-blue-600 rounded-full animate-spin" />
                ) : (
                  <>
                    <GoogleLogo />
                    <span className="text-slate-600 font-bold group-hover:text-slate-800 transition-colors">Masuk dengan Google</span>
                  </>
                )}
              </button>

              <div className="relative flex items-center gap-4 mb-8">
                <div className="h-px bg-slate-200 flex-1"></div>
                <span className="text-slate-400 text-xs font-bold uppercase tracking-wider">atau dengan email</span>
                <div className="h-px bg-slate-200 flex-1"></div>
              </div>

              {/* Form */}
              <form onSubmit={handleLogin} className="space-y-6">

                {/* Email Input */}
                <div className="group">
                  <label className="block text-sm font-bold text-slate-700 mb-1.5 ml-1">Email Address</label>
                  <div className="relative">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors">
                      <Mail size={20} />
                    </div>
                    <input
                      type="email"
                      name='email'
                      placeholder="nama@smk.belajar.id"
                      className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all placeholder:text-slate-400 text-slate-800 font-medium"
                      required
                    />
                  </div>
                </div>

                {/* Password Input */}
                <div className="group">
                  <label className="block text-sm font-bold text-slate-700 mb-1.5 ml-1">Kata Sandi</label>
                  <div className="relative">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors">
                      <Lock size={20} />
                    </div>
                    <input
                      type={showPassword ? "text" : "password"}
                      name='password'
                      placeholder="••••••••"
                      className="w-full pl-12 pr-12 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all placeholder:text-slate-400 text-slate-800 font-medium"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors p-1"
                    >
                      {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>
                  </div>
                </div>

                {/* Forgot Password */}
                <div className="flex justify-between items-center">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500" />
                    <span className="text-sm text-slate-500 font-medium">Ingat saya</span>
                  </label>
                  <a href="#" className="text-sm font-bold text-blue-600 hover:text-blue-700 hover:underline">
                    Lupa kata sandi?
                  </a>
                </div>

                {/* Submit Button */}
                <motion.button
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-4 bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold rounded-xl shadow-lg shadow-blue-500/30 hover:shadow-cyan-500/40 transition-all disabled:opacity-70 flex items-center justify-center gap-2 text-lg mt-2"
                >
                  {isLoading ? (
                    <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      Masuk Sekarang
                    </>
                  )}
                </motion.button>
              </form>

              <p className="mt-10 text-center text-slate-500 text-sm">
                Belum punya akun?{' '}
                <Link href="/student/register" className="text-blue-600 font-bold hover:underline">
                  Daftar disini
                </Link>
              </p>

            </div>
          </div>
        </div>
      </div>
    </motion.div>
  </div>
  )
};

export default LoginSiswa;