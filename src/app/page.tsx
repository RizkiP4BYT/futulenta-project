import React, { useState, useEffect } from 'react';
import { 
  Rocket, 
  Zap, 
  Globe, 
  ArrowRight, 
  Menu, 
  X, 
  CheckCircle, 
  Play,
  Code,
  Users,
  TrendingUp,
  ChevronDown, // Import icon dropdown
  School,      // Icon untuk Sekolah
  User         // Icon untuk Siswa
} from 'lucide-react';

const FutulentaApp = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLoginDropdownOpen, setIsLoginDropdownOpen] = useState(false); // State untuk dropdown login

  // Efek untuk mendeteksi scroll agar navbar berubah style
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      setIsLoginDropdownOpen(false); // Tutup dropdown saat scroll
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-sky-500 selection:text-white overflow-x-hidden">
      
      {/* --- NAVBAR --- */}
      <nav 
        className={`fixed w-full z-50 transition-all duration-300 ${
          isScrolled ? 'bg-white/80 backdrop-blur-md border-b border-slate-200 py-4 shadow-sm' : 'bg-transparent py-6'
        }`}
      >
        <div className="container mx-auto px-6 flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo(0,0)}>
            <div className="w-10 h-10 bg-gradient-to-tr from-blue-500 to-sky-400 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
              <Rocket className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold tracking-tight text-slate-900">Futulenta</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6 text-slate-600 text-sm font-medium">
            <button onClick={() => scrollToSection('features')} className="hover:text-blue-600 transition-colors">Fitur</button>
            <button onClick={() => scrollToSection('program')} className="hover:text-blue-600 transition-colors">Program</button>
            <button onClick={() => scrollToSection('testimoni')} className="hover:text-blue-600 transition-colors">Testimoni</button>
            
            {/* Divider Visual */}
            <div className="h-5 w-px bg-slate-200 mx-2"></div>

            {/* Dua Opsi Tombol & Dropdown Login */}
            <div className="flex items-center gap-3">
              
              {/* Dropdown Login */}
              <div className="relative">
                <button 
                  onClick={() => setIsLoginDropdownOpen(!isLoginDropdownOpen)}
                  onBlur={() => setTimeout(() => setIsLoginDropdownOpen(false), 200)} // Delay biar link bisa diklik sebelum close
                  className="flex items-center gap-1 px-4 py-2 text-slate-600 font-semibold hover:text-blue-600 transition-colors group"
                >
                  Masuk <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isLoginDropdownOpen ? 'rotate-180' : ''}`} />
                </button>

                {/* Dropdown Menu */}
                <div className={`absolute top-full right-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-slate-100 py-2 transform transition-all duration-200 origin-top-right z-50 ${isLoginDropdownOpen ? 'opacity-100 scale-100 visible' : 'opacity-0 scale-95 invisible'}`}>
                  <div className="px-4 py-2 border-b border-slate-50 mb-1">
                    <span className="text-xs text-slate-400 uppercase tracking-wider font-bold">Pilih Akun</span>
                  </div>
                  <a href="#" className="flex items-center gap-3 px-4 py-3 text-sm text-slate-600 hover:bg-blue-50 hover:text-blue-600 transition-colors mx-2 rounded-lg">
                    <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center">
                      <User className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="block font-semibold">Siswa</span>
                      <span className="text-xs text-slate-400">Masuk untuk belajar</span>
                    </div>
                  </a>
                  <a href="#" className="flex items-center gap-3 px-4 py-3 text-sm text-slate-600 hover:bg-blue-50 hover:text-blue-600 transition-colors mx-2 rounded-lg mt-1">
                    <div className="w-8 h-8 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center">
                      <School className="w-4 h-4" />
                    </div>
                     <div>
                      <span className="block font-semibold">Admin Sekolah</span>
                      <span className="text-xs text-slate-400">Dashboard Sekolah</span>
                    </div>
                  </a>
                </div>
              </div>

              {/* Tombol Daftar */}
              <button className="px-5 py-2.5 bg-blue-600 text-white rounded-full font-semibold hover:bg-blue-700 transition-all transform hover:scale-105 active:scale-95 shadow-lg shadow-blue-500/20">
                Daftar
              </button>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-slate-600 hover:text-blue-600"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-white border-b border-slate-100 p-6 flex flex-col gap-4 shadow-xl max-h-[80vh] overflow-y-auto">
            <button onClick={() => scrollToSection('features')} className="text-left py-2 text-slate-600 font-medium">Fitur</button>
            <button onClick={() => scrollToSection('program')} className="text-left py-2 text-slate-600 font-medium">Program</button>
            <button onClick={() => scrollToSection('testimoni')} className="text-left py-2 text-slate-600 font-medium">Testimoni</button>
            
            <div className="border-t border-slate-100 my-2 pt-4 flex flex-col gap-3">
              <span className="text-xs text-slate-400 uppercase tracking-wider font-bold mb-1">Area Masuk</span>
              
              <div className="grid grid-cols-2 gap-3">
                <button className="flex flex-col items-center justify-center gap-2 py-3 px-2 border border-slate-200 rounded-xl hover:border-blue-500 hover:bg-blue-50 transition-all group">
                  <User className="w-5 h-5 text-slate-400 group-hover:text-blue-600" />
                  <span className="text-sm font-semibold text-slate-600 group-hover:text-blue-700">Siswa</span>
                </button>
                <button className="flex flex-col items-center justify-center gap-2 py-3 px-2 border border-slate-200 rounded-xl hover:border-orange-500 hover:bg-orange-50 transition-all group">
                  <School className="w-5 h-5 text-slate-400 group-hover:text-orange-600" />
                  <span className="text-sm font-semibold text-slate-600 group-hover:text-orange-700">Admin Sekolah</span>
                </button>
              </div>

              <div className="relative flex py-2 items-center">
                <div className="flex-grow border-t border-slate-100"></div>
                <span className="flex-shrink-0 mx-4 text-slate-300 text-xs">Belum punya akun?</span>
                <div className="flex-grow border-t border-slate-100"></div>
              </div>

              <button className="w-full py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 shadow-lg shadow-blue-200 transition-colors">
                Daftar Sekarang
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* --- HERO SECTION --- */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        {/* Abstract Background Blobs - Modified to Blue/Sky */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 opacity-60 pointer-events-none">
          <div className="absolute top-10 left-10 w-72 h-72 bg-sky-200 rounded-full mix-blend-multiply filter blur-[128px] animate-blob"></div>
          <div className="absolute top-10 right-10 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-[128px] animate-blob animation-delay-2000"></div>
          <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-cyan-200 rounded-full mix-blend-multiply filter blur-[128px] animate-blob animation-delay-4000"></div>
        </div>

        <div className="container mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-xs font-semibold tracking-wide uppercase mb-8">
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
            Platform Edukasi Masa Depan
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 leading-tight text-slate-900">
            Masa Depan Ada <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-sky-500 to-blue-600 animate-gradient-x">
              Di Tanganmu!
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed">
            Futulenta membantu kamu mengembangkan skill digital, menemukan mentor terbaik, 
            dan membangun karir impian di era teknologi yang terus berkembang.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <button className="w-full sm:w-auto px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-semibold transition-all transform hover:scale-105 flex items-center justify-center gap-2 shadow-lg shadow-blue-500/25">
              Mulai Belajar <ArrowRight className="w-5 h-5" />
            </button>
            <button className="w-full sm:w-auto px-8 py-4 bg-white hover:bg-slate-50 text-slate-700 rounded-full font-semibold transition-all flex items-center justify-center gap-2 border border-slate-200 shadow-sm hover:shadow-md">
              <Play className="w-4 h-4 fill-current" /> Tonton Demo
            </button>
          </div>

          {/* Stats */}
          <div className="mt-20 pt-10 border-t border-slate-200 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {[
              { label: 'Siswa Aktif', value: '10k+' },
              { label: 'Mentor Expert', value: '250+' },
              { label: 'Kelas Premium', value: '100+' },
              { label: 'Review Bintang', value: '4.9/5' },
            ].map((stat, idx) => (
              <div key={idx} className="flex flex-col items-center">
                <span className="text-3xl font-bold text-slate-900 mb-1">{stat.value}</span>
                <span className="text-sm text-slate-500 uppercase tracking-wider">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- FEATURES SECTION --- */}
      <section id="features" className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-slate-900">Kenapa Memilih Futulenta?</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Kami menyediakan ekosistem belajar yang adaptif dengan kebutuhan industri saat ini.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<Zap className="w-6 h-6 text-yellow-500" />}
              title="Kurikulum Adaptif"
              desc="Materi yang selalu diperbarui mengikuti tren teknologi terbaru dan kebutuhan pasar global."
            />
            <FeatureCard 
              icon={<Users className="w-6 h-6 text-blue-500" />}
              title="Mentoring 1-on-1"
              desc="Bimbingan langsung dari praktisi ahli untuk membantu memecahkan masalah belajarmu."
            />
            <FeatureCard 
              icon={<TrendingUp className="w-6 h-6 text-emerald-500" />}
              title="Jalur Karir Terarah"
              desc="Roadmap pembelajaran yang jelas dari pemula hingga menjadi profesional siap kerja."
            />
          </div>
        </div>
      </section>

      {/* --- PROGRAM SECTION (BENTO GRID STYLE) --- */}
      <section id="program" className="py-24 relative overflow-hidden bg-slate-50">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-2 text-slate-900">Program Unggulan</h2>
              <p className="text-slate-600">Pilih jalur yang sesuai dengan minatmu.</p>
            </div>
            <button className="hidden md:flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium mt-4 md:mt-0">
              Lihat Semua Program <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-4 h-auto md:h-[600px]">
            
            {/* Large Card 1 */}
            <div className="md:col-span-2 md:row-span-2 group relative rounded-2xl overflow-hidden bg-white border border-slate-200 p-8 flex flex-col justify-end shadow-sm hover:shadow-xl transition-all duration-300">
              <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent z-10"></div>
              <div className="absolute top-0 right-0 p-32 bg-blue-100 blur-3xl rounded-full -translate-y-1/2 translate-x-1/2 group-hover:bg-blue-200 transition-all duration-500"></div>
              
              <div className="relative z-20">
                <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center mb-4 text-blue-600">
                  <Code className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold mb-2 text-slate-900">Full Stack Development</h3>
                <p className="text-slate-600 mb-6 line-clamp-2">
                  Kuasai frontend dan backend. Bangun aplikasi web modern dari nol hingga deploy ke cloud server.
                </p>
                <button className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-900 rounded-lg text-sm font-medium transition-colors">
                  Detail Program
                </button>
              </div>
            </div>

            {/* Small Card 2 - Changed from Purple to Sky Blue */}
            <div className="md:col-span-2 md:row-span-1 group relative rounded-2xl overflow-hidden bg-white border border-slate-200 p-8 flex flex-col justify-center shadow-sm hover:shadow-lg transition-all">
              <div className="absolute inset-0 bg-gradient-to-r from-sky-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative z-10 flex items-start gap-4">
                <div className="w-12 h-12 bg-sky-50 rounded-lg flex items-center justify-center text-sky-600 shrink-0">
                  <Zap className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2 text-slate-900">UI/UX Design Masterclass</h3>
                  <p className="text-slate-600 text-sm">Pelajari cara membuat desain antarmuka yang estetis dan fungsional.</p>
                </div>
              </div>
            </div>

            {/* Small Card 3 */}
            <div className="md:col-span-1 md:row-span-1 group relative rounded-2xl overflow-hidden bg-white border border-slate-200 p-6 flex flex-col justify-between shadow-sm hover:shadow-lg transition-all">
               <div className="absolute top-0 right-0 w-20 h-20 bg-green-50 blur-xl rounded-full"></div>
               <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center text-green-600 mb-4">
                  <Globe className="w-5 h-5" />
               </div>
               <div>
                 <h3 className="text-lg font-bold text-slate-900">Digital Marketing</h3>
                 <p className="text-slate-500 text-sm mt-1">SEO, Ads, & Social Media.</p>
               </div>
            </div>

            {/* Small Card 4 */}
            <div className="md:col-span-1 md:row-span-1 group relative rounded-2xl overflow-hidden bg-white border border-slate-200 p-6 flex flex-col justify-between shadow-sm hover:shadow-lg transition-all">
               <div className="absolute top-0 left-0 w-20 h-20 bg-orange-50 blur-xl rounded-full"></div>
               <div className="w-10 h-10 bg-orange-50 rounded-lg flex items-center justify-center text-orange-600 mb-4">
                  <TrendingUp className="w-5 h-5" />
               </div>
               <div>
                 <h3 className="text-lg font-bold text-slate-900">Data Science</h3>
                 <p className="text-slate-500 text-sm mt-1">Python, SQL, & Visualisasi.</p>
               </div>
            </div>

          </div>
          
          <button className="md:hidden w-full mt-6 py-3 border border-slate-200 rounded-lg text-slate-600 font-medium">
             Lihat Semua Program
          </button>
        </div>
      </section>

      {/* --- CTA SECTION --- */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-blue-600 to-sky-500 px-6 py-16 md:px-16 md:py-20 text-center shadow-2xl shadow-blue-200">
            {/* Decorative Patterns */}
            <div className="absolute top-0 left-0 w-full h-full opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
            
            <h2 className="relative text-3xl md:text-5xl font-bold mb-6 text-white">
              Siap Mengubah Masa Depanmu?
            </h2>
            <p className="relative text-blue-50 text-lg md:text-xl max-w-2xl mx-auto mb-10">
              Bergabunglah dengan 10.000+ talenta digital lainnya dan mulai perjalanan karirmu hari ini bersama Futulenta.
            </p>
            <div className="relative flex flex-col sm:flex-row justify-center gap-4">
              <button className="px-8 py-4 bg-white text-blue-600 rounded-full font-bold hover:bg-slate-100 transition-colors shadow-lg">
                Daftar Gratis Sekarang
              </button>
              <button className="px-8 py-4 bg-blue-800/50 text-white border border-blue-400/30 rounded-full font-bold hover:bg-blue-800/70 transition-colors backdrop-blur-sm">
                Konsultasi Karir
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="bg-white pt-20 pb-10 border-t border-slate-200">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <Rocket className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold text-slate-900">Futulenta</span>
              </div>
              <p className="text-slate-500 text-sm leading-relaxed mb-6">
                Platform edukasi teknologi terdepan di Indonesia. Kami mencetak talenta digital siap kerja untuk masa depan.
              </p>
              <div className="flex gap-4">
                {['Twitter', 'Instagram', 'LinkedIn'].map((social) => (
                  <div key={social} className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center text-slate-500 hover:bg-blue-600 hover:text-white transition-all cursor-pointer">
                    <span className="sr-only">{social}</span>
                    <div className="w-4 h-4 bg-current rounded-sm"></div> 
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-bold mb-6 text-slate-900">Program</h4>
              <ul className="space-y-4 text-sm text-slate-500">
                <li className="hover:text-blue-600 cursor-pointer">Web Development</li>
                <li className="hover:text-blue-600 cursor-pointer">UI/UX Design</li>
                <li className="hover:text-blue-600 cursor-pointer">Data Science</li>
                <li className="hover:text-blue-600 cursor-pointer">Digital Marketing</li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-6 text-slate-900">Perusahaan</h4>
              <ul className="space-y-4 text-sm text-slate-500">
                <li className="hover:text-blue-600 cursor-pointer">Tentang Kami</li>
                <li className="hover:text-blue-600 cursor-pointer">Karir</li>
                <li className="hover:text-blue-600 cursor-pointer">Blog</li>
                <li className="hover:text-blue-600 cursor-pointer">Partner</li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-6 text-slate-900">Hubungi Kami</h4>
              <ul className="space-y-4 text-sm text-slate-500">
                <li className="flex items-start gap-3">
                  <span className="block mt-1 w-1.5 h-1.5 rounded-full bg-blue-600"></span>
                  support@futulenta.id
                </li>
                <li className="flex items-start gap-3">
                  <span className="block mt-1 w-1.5 h-1.5 rounded-full bg-blue-600"></span>
                  +62 812 3456 7890
                </li>
                <li className="flex items-start gap-3">
                  <span className="block mt-1 w-1.5 h-1.5 rounded-full bg-blue-600"></span>
                  Jakarta Selatan, Indonesia
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
            <p>&copy; 2024 Futulenta. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-blue-600">Privacy Policy</a>
              <a href="#" className="hover:text-blue-600">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

// Reusable Component untuk Feature Card
const FeatureCard = ({ icon, title, desc }) => (
  <div className="group p-8 rounded-2xl bg-white border border-slate-200 hover:border-blue-500/50 hover:shadow-lg hover:shadow-blue-500/5 transition-all duration-300">
    <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
      {icon}
    </div>
    <h3 className="text-xl font-bold mb-3 text-slate-900 group-hover:text-blue-600 transition-colors">{title}</h3>
    <p className="text-slate-600 leading-relaxed">{desc}</p>
  </div>
);

export default FutulentaApp;