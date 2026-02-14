'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowLeft, 
  School, 
  Mail, 
  Phone, 
  Send, 
  CheckCircle2, 
  Zap, 
  Sparkles,
  Building2,
  BrainCircuit
} from 'lucide-react';
import Link from 'next/link'; // Gunakan import asli di project

// --- 1. KOMPONEN VISUAL (Cursor & Background) ---
// (Sama seperti Homepage agar konsisten)

const CustomCursor = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      const target = e.target as HTMLElement;
      const isClickable = 
        window.getComputedStyle(target).cursor === 'pointer' ||
        target.tagName.toLowerCase() === 'button' ||
        target.closest('a') !== null ||
        target.tagName.toLowerCase() === 'input';
      setIsHovering(!!isClickable);
    };
    window.addEventListener('mousemove', updateMousePosition);
    return () => window.removeEventListener('mousemove', updateMousePosition);
  }, []);

  return (
    <>
      <style>{`@media (min-width: 768px) { body, button, a, input, select, textarea { cursor: none !important; } }`}</style>
      <motion.div className="fixed top-0 left-0 w-3 h-3 bg-blue-600 rounded-full pointer-events-none z-[9999] hidden md:block" style={{ x: mousePosition.x - 6, y: mousePosition.y - 6 }} />
      <motion.div className="fixed top-0 left-0 border border-blue-400 rounded-full pointer-events-none z-[9998] mix-blend-difference hidden md:block"
        animate={{
          x: mousePosition.x - (isHovering ? 24 : 12), y: mousePosition.y - (isHovering ? 24 : 12),
          width: isHovering ? 48 : 24, height: isHovering ? 48 : 24,
          backgroundColor: isHovering ? 'rgba(59, 130, 246, 0.2)' : 'transparent',
          borderColor: isHovering ? 'rgba(59, 130, 246, 0.8)' : 'rgba(59, 130, 246, 0.4)',
        }}
        transition={{ type: "spring", stiffness: 500, damping: 28, mass: 0.5 }}
      />
    </>
  );
};

const BackgroundParticles = () => {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10 bg-slate-50">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      <motion.div 
        animate={{ x: [0, 50, 0], y: [0, 30, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute top-[-10%] left-[-5%] w-[600px] h-[600px] bg-blue-400/20 rounded-full blur-[120px]"
      />
      <motion.div 
        animate={{ x: [0, -30, 0], y: [0, 50, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-cyan-400/20 rounded-full blur-[120px]"
      />
    </div>
  );
};

// --- 2. MAIN PAGE ---

export default function SchoolSubmitPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulasi kirim data
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-blue-200 selection:text-blue-900 overflow-hidden relative">
      <CustomCursor />
      <BackgroundParticles />

      {/* --- NAVBAR SIMPEL --- */}
      <nav className="fixed top-0 w-full z-50 py-6 px-6">
        <div className="container mx-auto flex justify-between items-center">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-white/80 backdrop-blur-md rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/10 border border-white group-hover:scale-105 transition-transform">
               {/* Ganti dengan <img src="/logo.svg" /> jika ada */}
               <Zap className="text-blue-600 fill-current" size={20} />
            </div>
            <span className="text-xl font-bold text-slate-800">Futulenta</span>
          </Link>
          
          <Link href="/" className="px-5 py-2.5 bg-white/50 backdrop-blur-sm border border-slate-200 rounded-full text-sm font-semibold text-slate-600 hover:text-blue-600 hover:bg-white transition-all flex items-center gap-2">
            <ArrowLeft size={16} /> Kembali ke Beranda
          </Link>
        </div>
      </nav>

      {/* --- CONTENT --- */}
      <main className="container mx-auto px-6 min-h-screen flex items-center pt-20">
        <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          
          {/* KIRI: INFORMASI & PERSUASI */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-100/50 text-blue-700 text-sm font-bold border border-blue-200">
              <Sparkles size={16} /> Mitra Pendidikan Masa Depan
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-tight">
              Bawa Sekolah Anda ke <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">Era Kecerdasan Buatan.</span>
            </h1>

            <p className="text-lg text-slate-600 leading-relaxed">
              Daftarkan sekolah Anda untuk mendapatkan akses dasbor monitoring siswa, analisis bakat berbasis AI, dan rekomendasi kurikulum yang personal.
            </p>

            <div className="space-y-4 pt-4">
              {[
                { icon: BrainCircuit, text: "Analisis Profil Siswa Otomatis dengan AI" },
                { icon: Zap, text: "Laporan Potensi Karir Real-time" },
                { icon: CheckCircle2, text: "Gratis Biaya Pendaftaran untuk Mitra Awal" }
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 shrink-0">
                    <item.icon size={18} />
                  </div>
                  <span className="font-medium text-slate-700">{item.text}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* KANAN: FORMULIR */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            {/* Dekorasi Belakang Form */}
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-600 to-cyan-400 rounded-[2rem] blur-xl opacity-20 transform rotate-3 scale-105"></div>
            
            <div className="bg-white/80 backdrop-blur-xl border border-white/50 rounded-[2rem] p-8 md:p-10 shadow-2xl shadow-blue-900/5 relative z-10">
              
              <AnimatePresence mode="wait">
                {!isSuccess ? (
                  <motion.form 
                    key="form"
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    onSubmit={handleSubmit} 
                    className="space-y-6"
                  >
                    <div className="text-center mb-8">
                      <h2 className="text-2xl font-bold text-slate-900">Formulir Kemitraan</h2>
                      <p className="text-slate-500 text-sm">Isi data di bawah, tim kami akan segera menghubungi Anda.</p>
                    </div>

                    <div className="space-y-5">
                      {/* Nama Sekolah */}
                      <div>
                        <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">Nama Sekolah</label>
                        <div className="relative group">
                          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors">
                            <School size={20} />
                          </div>
                          <input 
                            type="text" 
                            required
                            placeholder="Contoh: SMK Muhammadiyah 1 Palembang"
                            className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all font-medium placeholder:text-slate-400"
                          />
                        </div>
                      </div>

                      {/* Email Sekolah */}
                      <div>
                        <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">Email Resmi Sekolah</label>
                        <div className="relative group">
                          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors">
                            <Mail size={20} />
                          </div>
                          <input 
                            type="email" 
                            required
                            placeholder="admin@sekolah.sch.id"
                            className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all font-medium placeholder:text-slate-400"
                          />
                        </div>
                      </div>

                      {/* Nomor Telepon */}
                      <div>
                        <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">Nomor Telepon / WhatsApp</label>
                        <div className="relative group">
                          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors">
                            <Phone size={20} />
                          </div>
                          <input 
                            type="tel" 
                            required
                            placeholder="0812-xxxx-xxxx"
                            className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all font-medium placeholder:text-slate-400"
                          />
                        </div>
                      </div>
                    </div>

                    <button 
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-4 bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold rounded-xl shadow-lg shadow-blue-500/30 hover:shadow-cyan-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-4"
                    >
                      {isSubmitting ? (
                         "Mengirim Data..."
                      ) : (
                        <>
                          Kirim Pengajuan <Send size={18} />
                        </>
                      )}
                    </button>
                    
                    <p className="text-xs text-center text-slate-400 mt-4">
                      Dengan mengirimkan form ini, Anda menyetujui kebijakan privasi data Futulenta.
                    </p>
                  </motion.form>
                ) : (
                  // SUKSES STATE
                  <motion.div 
                    key="success"
                    initial={{ opacity: 0, scale: 0.8 }} 
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center text-center py-10"
                  >
                    <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-6">
                      <CheckCircle2 size={48} className="text-green-600" />
                    </div>
                    <h2 className="text-3xl font-bold text-slate-900 mb-2">Terima Kasih!</h2>
                    <p className="text-slate-500 text-lg mb-8 max-w-xs">
                      Data sekolah Anda telah kami terima. Tim kami akan menghubungi via WhatsApp/Email dalam 1x24 jam.
                    </p>
                    <Link href="/" className="px-8 py-3 bg-slate-100 text-slate-700 font-bold rounded-xl hover:bg-slate-200 transition-colors">
                      Kembali ke Beranda
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </motion.div>
        </div>
      </main>

    </div>
  );
}