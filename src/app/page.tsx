'use client';

import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { 
  ArrowRight, 
  BrainCircuit, 
  ChevronDown, 
  School, 
  User, 
  LogIn,
  Target, 
  Sparkles,
  CheckCircle2,
  TrendingUp,
  GraduationCap,
  History,
  UserCheck,
  Play,
  Mail,
  Phone,
  MapPin
} from 'lucide-react';
import Link from 'next/link';

import CustomCursor from './components/CustomCursor';

// --- KOMPONEN: BACKGROUND PARTICLES ---
const BackgroundParticles = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1000], [0, 300]);
  const y2 = useTransform(scrollY, [0, 1000], [0, -200]);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10 bg-slate-50">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      <motion.div 
        style={{ y: y1 }}
        className="absolute top-[-10%] left-[-5%] w-[600px] h-[600px] bg-blue-400/20 rounded-full blur-[120px]"
      />
      <motion.div 
        style={{ y: y2 }}
        className="absolute top-[40%] right-[-10%] w-[500px] h-[500px] bg-cyan-400/20 rounded-full blur-[120px]"
      />
      <motion.div 
        className="absolute bottom-[-10%] left-[20%] w-[400px] h-[400px] bg-purple-400/10 rounded-full blur-[100px]"
      />
    </div>
  );
};

// --- NAVBAR ---
const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white/80 backdrop-blur-xl border-b border-slate-200/60 py-4' : 'bg-transparent py-6'
    }`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-3 cursor-pointer">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/30">
            <img src={"/logo.svg"} className='w-6 h-6'/>
          </div>
          <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-800 to-slate-600">
            Futulenta
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8 font-medium text-slate-500">
          {['Beranda', 'Fitur Unggulan', 'Mekanisme', 'Tentang'].map((item) => (
            <a key={item} href={`#${item.toLowerCase().replace(' ', '-')}`} className="hover:text-blue-600 transition-colors relative group">
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all group-hover:w-full"></span>
            </a>
          ))}
        </div>

        <div className="relative">
          <button 
            onClick={() => setIsLoginOpen(!isLoginOpen)}
            className="flex items-center gap-2 px-5 py-2.5 bg-slate-900 text-white rounded-full font-semibold hover:bg-slate-800 transition-all hover:scale-105 active:scale-95 shadow-lg shadow-slate-900/20"
          >
            Masuk Akun
            <ChevronDown className={`w-4 h-4 transition-transform ${isLoginOpen ? 'rotate-180' : ''}`} />
          </button>

          <AnimatePresence>
            {isLoginOpen && (
              <motion.div 
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                className="absolute top-full right-0 mt-2 w-60 bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden p-2"
              >
                <Link href="/login" className="flex items-center gap-3 p-3 hover:bg-blue-50 rounded-xl transition-colors group">
                  <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    <User size={20} />
                  </div>
                  <div>
                    <p className="font-bold text-slate-700 text-sm">Siswa</p>
                    <p className="text-xs text-slate-400">Login peserta tes</p>
                  </div>
                </Link>
                <Link href="/admin/login" className="flex items-center gap-3 p-3 hover:bg-cyan-50 rounded-xl transition-colors group">
                  <div className="w-10 h-10 bg-cyan-100 text-cyan-600 rounded-lg flex items-center justify-center group-hover:bg-cyan-600 group-hover:text-white transition-colors">
                    <School size={20} />
                  </div>
                  <div>
                    <p className="font-bold text-slate-700 text-sm">Sekolah / Guru</p>
                    <p className="text-xs text-slate-400">Dashboard Admin</p>
                  </div>
                </Link>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </nav>
  );
};

// --- HERO SECTION ---
const HeroSection = () => {
  return (
    <section id="beranda" className="min-h-screen flex items-center relative pt-24 pb-12 overflow-hidden">
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center gap-12">
        
        <div className="w-full md:w-1/2 z-10 space-y-8">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-7xl font-extrabold text-slate-900 leading-tight"
          >
            Kenali Potensi <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-cyan-500 to-purple-500">
              Masa Depanmu.
            </span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-slate-600 leading-relaxed max-w-lg"
          >
            Temukan minat, bakat, dan potensi siswa dengan bantuan <strong>AI Generatif</strong>. Bentuk karakter siswa menjadi lebih baik lagi!
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Link href="/login" className="px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-full font-bold shadow-xl shadow-blue-500/30 hover:scale-105 transition-transform flex items-center justify-center gap-2 group">
              <LogIn size={20} />
              Cek Potensimu Sekarang
            </Link>
            <Link href="/school-submit" className="px-8 py-4 bg-white text-slate-700 border border-slate-200 rounded-full font-bold hover:border-blue-300 hover:text-blue-600 transition-colors flex items-center justify-center gap-2 shadow-sm">
              <School size={18} />
              Daftarkan Sekolahmu!
            </Link>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex items-center gap-8 pt-6 border-t border-slate-200/50"
          >
            <div>
              <p className="text-3xl font-bold text-slate-900">15k+</p>
              <p className="text-sm text-slate-500 font-medium">Siswa Terbantu</p>
            </div>
            <div className="w-px h-10 bg-slate-200"></div>
            <div>
              <p className="text-3xl font-bold text-slate-900">95%</p>
              <p className="text-sm text-slate-500 font-medium">Akurasi AI</p>
            </div>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="w-full md:w-1/2 relative flex justify-center"
        >
          {/* Main Visual Card */}
          <motion.div 
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="relative z-10 w-[85%] aspect-square bg-gradient-to-br from-white/80 to-blue-50/80 backdrop-blur-xl rounded-[2.5rem] border border-white/50 shadow-[0_30px_60px_-15px_rgba(59,130,246,0.2)] p-8 flex flex-col items-center justify-center text-center"
          >
            <div className="w-32 h-32 bg-blue-100 rounded-full flex items-center justify-center mb-6 relative group">
               <div className="absolute inset-0 bg-blue-400 rounded-full blur-2xl opacity-20 group-hover:opacity-40 transition-opacity"></div>
               <BrainCircuit className="w-16 h-16 text-blue-600" />
            </div>
            <h3 className="text-2xl font-bold text-slate-800 mb-2">Analisis Selesai!</h3>
            <p className="text-slate-500 text-sm mb-6">Profil kamu menunjukkan dominasi:</p>
            
            <div className="w-full space-y-3">
               <div className="flex justify-between text-xs font-bold text-slate-600 px-1">
                  <span>Logika</span>
                  <span>92%</span>
               </div>
               <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                  <motion.div initial={{ width: 0 }} animate={{ width: '92%' }} transition={{ duration: 1.5, delay: 0.8 }} className="h-full bg-blue-500 rounded-full" />
               </div>
               
               <div className="flex justify-between text-xs font-bold text-slate-600 px-1 mt-2">
                  <span>Kreativitas</span>
                  <span>78%</span>
               </div>
               <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                  <motion.div initial={{ width: 0 }} animate={{ width: '78%' }} transition={{ duration: 1.5, delay: 1 }} className="h-full bg-purple-500 rounded-full" />
               </div>
            </div>

            {/* Floating Elements */}
            <motion.div 
               animate={{ y: [0, 10, 0] }}
               transition={{ duration: 4, repeat: Infinity, delay: 1 }}
               className="absolute -top-6 -right-6 bg-white p-4 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-3"
            >
               <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                  <CheckCircle2 size={20} />
               </div>
               <div className="text-left">
                  <p className="text-[10px] text-slate-400 font-bold uppercase">Status</p>
                  <p className="font-bold text-slate-800 text-sm">Siap Kerja</p>
               </div>
            </motion.div>

             <motion.div 
               animate={{ y: [0, -10, 0] }}
               transition={{ duration: 5, repeat: Infinity, delay: 0.5 }}
               className="absolute -bottom-8 -left-4 bg-white p-4 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-3"
             >
               <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center text-amber-600">
                  <TrendingUp size={20} />
               </div>
               <div className="text-left">
                  <p className="text-[10px] text-slate-400 font-bold uppercase">Potensi</p>
                  <p className="font-bold text-slate-800 text-sm">Tech Lead</p>
               </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

// --- FEATURE SECTION ---
const FeatureSection = () => {
  const features = [
    {
      icon: GraduationCap,
      title: "Semua Jenjang",
      desc: "Adaptif untuk siswa SD, SMP, hingga SMA/SMK sesuai tahap perkembangan kognitif.",
      color: "bg-blue-50 text-blue-600"
    },
    {
      icon: TrendingUp,
      title: "Analisis SWOT",
      desc: "Temukan Kelebihan (Strengths) dan Kekurangan (Weaknesses) untuk pengembangan diri.",
      color: "bg-purple-50 text-purple-600"
    },
    {
      icon: History,
      title: "Riwayat Progres",
      desc: "Lakukan tes ulang kapan saja tanpa menghapus data lama. Pantau perkembanganmu.",
      color: "bg-cyan-50 text-cyan-600"
    },
    {
      icon: UserCheck,
      title: "Monitoring Guru",
      desc: "Guru BK dapat memantau hasil untuk memberikan bimbingan yang lebih personal.",
      color: "bg-amber-50 text-amber-600"
    }
  ];

  return (
    <section id="fitur-unggulan" className="py-20 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <span className="text-blue-600 font-bold tracking-widest text-xs uppercase mb-2 block">Mengapa Futulenta?</span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Lebih Dari Sekadar Tes Biasa</h2>
          <p className="text-slate-500 mt-4">Kami mengombinasikan psikologi pendidikan dengan teknologi terkini untuk hasil yang akurat.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-white p-8 rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/50 hover:shadow-blue-500/10 transition-all duration-300 group"
            >
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${item.color} group-hover:scale-110 transition-transform`}>
                <item.icon size={28} />
              </div>
              <h3 className="text-lg font-bold text-slate-800 mb-3">{item.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- MECHANISM SECTION ---
const MechanismSection = () => {
  return (
    <section id="mekanisme" className="py-24 bg-white/50 backdrop-blur-sm border-y border-slate-200/50">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2">
            <span className="text-purple-600 font-bold tracking-widest text-xs uppercase mb-2 block">Technology Core</span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
              Ditenagai oleh <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Google Gemini AI</span>
            </h2>
            <p className="text-slate-600 text-lg mb-8 leading-relaxed">
              Futulenta tidak menggunakan rumus kaku. Kami menggunakan AI Generatif untuk memahami konteks jawaban esai dan studi kasusmu secara mendalam, layaknya psikolog profesional.
            </p>
            
            <div className="space-y-6">
              {[
                { title: "Adaptif", desc: "Soal menyesuaikan dengan jawaban sebelumnya." },
                { title: "Humanis", desc: "Bahasa santai yang mudah dimengerti siswa." },
                { title: "Real-Time", desc: "Hasil analisis keluar dalam hitungan detik." }
              ].map((point, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center text-green-600 mt-1 shrink-0">
                    <CheckCircle2 size={14} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800">{point.title}</h4>
                    <p className="text-sm text-slate-500">{point.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:w-1/2 grid grid-cols-2 gap-6">
             <div className="space-y-6 mt-12">
               <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-100">
                 <User size={32} className="text-blue-500 mb-4" />
                 <h4 className="font-bold text-slate-800">1. Profiling</h4>
                 <p className="text-xs text-slate-500 mt-2">Deteksi gaya belajar & kepribadian dasar.</p>
               </div>
               <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-100">
                 <Target size={32} className="text-cyan-500 mb-4" />
                 <h4 className="font-bold text-slate-800">3. Rekomendasi</h4>
                 <p className="text-xs text-slate-500 mt-2">Saran jurusan & karier presisi.</p>
               </div>
             </div>
             <div className="space-y-6">
               <div className="bg-gradient-to-br from-blue-600 to-purple-600 p-6 rounded-2xl shadow-lg text-white">
                 <BrainCircuit size={32} className="text-white mb-4" />
                 <h4 className="font-bold">2. Deep Analysis</h4>
                 <p className="text-xs text-blue-100 mt-2">AI menganalisis logika pemecahan masalahmu.</p>
               </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// --- FOOTER ---
const Footer = () => (
  <footer className="bg-slate-900 text-white pt-20 pb-10 relative overflow-hidden">
    {/* Footer Background Effect */}
    <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent"></div>
    <div className="absolute -top-20 -right-20 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl"></div>

    <div className="container mx-auto px-6 relative z-10">
      <div className="flex flex-col md:flex-row justify-between gap-12 mb-16">
        
        {/* Kiri: Brand & Desc */}
        <div className="md:w-1/2">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center">
              <img src={"/logo.svg"} className='w-6 h-6' />
            </div>
            <span className="text-xl font-bold">Futulenta</span>
          </div>
          <p className="text-slate-400 leading-relaxed mb-6 max-w-sm">
            Membantu siswa Indonesia menemukan potensi emas mereka melalui teknologi asesmen berbasis kecerdasan buatan yang adaptif dan personal.
          </p>
          <div className="flex gap-4">
            {/* Social Icons Placeholder */}
            {[1,2,3].map(i => <div key={i} className="w-8 h-8 rounded-full bg-slate-800 hover:bg-blue-600 transition-colors cursor-pointer border border-slate-700"></div>)}
          </div>
        </div>

        {/* Kanan: Kontak Kami (Replaces Columns) */}
        <div className="md:w-1/2 flex flex-col md:items-end">
          <h4 className="font-bold text-lg mb-6">Kontak Kami</h4>
          <ul className="space-y-6 text-slate-400 text-sm md:text-right">
            <li>
              <a href="mailto:admin@futulenta.id" className="group flex items-center md:justify-end gap-4 hover:text-white transition-colors">
                <span className="order-2 md:order-1 font-medium">admin@futulenta.id</span>
                <div className="w-10 h-10 rounded-xl bg-slate-800 group-hover:bg-blue-600 flex items-center justify-center text-blue-400 group-hover:text-white transition-all order-1 md:order-2 shrink-0 border border-slate-700">
                  <Mail size={18} />
                </div>
              </a>
            </li>
            <li>
              <a href="https://wa.me/6281273291234" className="group flex items-center md:justify-end gap-4 hover:text-white transition-colors">
                <span className="order-2 md:order-1 font-medium">+62 812-6275-5313 (Furina Assistant)</span>
                <div className="w-10 h-10 rounded-xl bg-slate-800 group-hover:bg-green-600 flex items-center justify-center text-green-400 group-hover:text-white transition-all order-1 md:order-2 shrink-0 border border-slate-700">
                  <Phone size={18} />
                </div>
              </a>
            </li>
            <li>
              <div className="group flex items-center md:justify-end gap-4">
                <span className="order-2 md:order-1 leading-relaxed font-medium">
                  Futulenta Workspace<br/>
                  Jl. Jenderal Sudirman KM. 3,5, Palembang
                </span>
                <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center text-red-400 order-1 md:order-2 shrink-0 border border-slate-700">
                  <MapPin size={18} />
                </div>
              </div>
            </li>
          </ul>
        </div>

      </div>

      <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
        <p>&copy; 2026 Futulenta Team. SMK Muhammadiyah 1 Palembang.</p>
        <p>Dibuat dengan ❤️ untuk Pendidikan Indonesia.</p>
      </div>
    </div>
  </footer>
);

// --- MAIN APP COMPONENT ---
const LandingPage = () => {
  return (
    <div className="font-sans antialiased text-slate-900 selection:bg-blue-200 selection:text-blue-900">
      <CustomCursor />
      <BackgroundParticles />
      
      <Navbar />
      <HeroSection />
      <FeatureSection />
      <MechanismSection />
      <Footer />
    </div>
  );
};

export default LandingPage;