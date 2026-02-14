'use client';

import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation'; // <-- Import ini Bang
import Link from 'next/link'; // <-- Gunakan Link supaya SPA
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, FileText, Settings, LogOut, User, Menu, X,
  ChevronDown, Loader2
} from 'lucide-react';
import { getStudentDashboardData } from '@/app/actions/dashboard';
import { signOut } from 'next-auth/react';

// --- CONFIG NAVIGASI ---
const navLinks = [
  { label: 'Dashboard', href: '/student/dashboard', icon: LayoutDashboard },
  { label: 'Riwayat Tes', href: '/student/history', icon: FileText },
  { label: 'Profil Saya', href: '/student/profile', icon: User },
];

// --- CONTEXT ---
type DashboardContextType = {
  isSidebarOpen: boolean;
  toggleSidebar: () => void;
  hasTested: boolean;
  currentUser: any;
  latestAssessment: any;
  loading: boolean;
};

const DashboardContext = createContext<DashboardContextType | undefined>(undefined);

export const useDashboard = () => {
  const context = useContext(DashboardContext);
  if (!context) throw new Error('useDashboard must be used within a DashboardProvider');
  return context;
};

// --- COMPONENTS NAV & SIDEBAR ---

const NavItemDesktop = ({ icon: Icon, label, href, active }: any) => (
  <Link href={href}>
    <button className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
      active 
        ? 'bg-white text-blue-600 shadow-sm ring-1 ring-slate-200' 
        : 'text-slate-500 hover:text-slate-900 hover:bg-white/50'
    }`}>
      <Icon size={18} /> <span>{label}</span>
    </button>
  </Link>
);

const NavItemMobile = ({ icon: Icon, label, href, active, onClick }: any) => (
  <Link href={href} onClick={onClick}>
    <div className={`flex items-center gap-4 w-full p-4 rounded-xl text-left font-medium transition-colors ${
      active 
        ? 'bg-blue-50 text-blue-600' 
        : 'text-slate-600 hover:bg-slate-50'
    }`}>
      <Icon size={20} /> {label}
    </div>
  </Link>
);

const TopNavigation = () => {
  const { toggleSidebar, currentUser } = useDashboard();
  const pathname = usePathname(); // <-- Ambil path sekarang
  const [isProfileOpen, setProfileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="h-20 bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-40 px-4 lg:px-8 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <button onClick={toggleSidebar} className="lg:hidden p-2 text-slate-500 hover:bg-slate-100 rounded-lg transition-colors">
          <Menu size={24} />
        </button>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/30 shrink-0 bg-blue-600">
            <img src="/logo.svg" className='w-6 h-6 invert brightness-0' />
          </div>
          <span className="text-xl font-bold text-slate-800 hidden sm:block">Futulenta</span>
        </div>
      </div>

      {/* Navigasi Desktop Dinamis */}
      <nav className="hidden lg:flex items-center gap-1 bg-slate-100/80 p-1.5 rounded-full border border-slate-200">
        {navLinks.map((link) => (
          <NavItemDesktop 
            key={link.href}
            {...link}
            active={pathname === link.href} 
          />
        ))}
      </nav>

      <div className="flex items-center gap-3">
        <div className="relative" ref={dropdownRef}>
          <button onClick={() => setProfileOpen(!isProfileOpen)} className="flex items-center gap-3 pl-2 cursor-pointer group focus:outline-none">
            <div className="text-right hidden md:block">
              <p className="text-sm font-bold text-slate-800 leading-none group-hover:text-blue-600 transition-colors">{currentUser?.name}</p>
              <p className="text-[10px] font-bold text-slate-400 uppercase mt-1">{currentUser?.class?.name}</p>
            </div>
            <div className="w-10 h-10 rounded-full border border-slate-200 overflow-hidden shadow-sm">
               <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${currentUser?.name}`} alt="Profile" className="w-full h-full bg-slate-50" />
            </div>
          </button>
          
          <AnimatePresence>
            {isProfileOpen && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} className="absolute right-0 top-full mt-4 w-64 bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden z-50">
                <div className="p-2">
                   <button onClick={() => signOut()} className="flex items-center gap-3 w-full p-3 rounded-xl hover:bg-red-50 text-red-600 transition-colors">
                      <LogOut size={18} /> <span className="text-sm font-medium">Keluar Akun</span>
                   </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
};

const MobileSidebar = () => {
  const { isSidebarOpen, toggleSidebar } = useDashboard();
  const pathname = usePathname();

  return (
    <AnimatePresence>
      {isSidebarOpen && (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 lg:hidden" onClick={toggleSidebar} />
          <motion.div initial={{ x: "-100%" }} animate={{ x: 0 }} exit={{ x: "-100%" }} transition={{ type: "spring", stiffness: 300, damping: 30 }} className="fixed inset-y-0 left-0 w-72 bg-white z-50 lg:hidden shadow-2xl flex flex-col">
            <div className="p-6 flex justify-between items-center border-b border-slate-100">
              <span className="font-bold text-xl">Futulenta</span>
              <button onClick={toggleSidebar} className="p-2 text-slate-400 hover:text-slate-600"><X size={20} /></button>
            </div>
            <div className="p-4 space-y-1 flex-1">
              {navLinks.map((link) => (
                <NavItemMobile 
                  key={link.href}
                  {...link}
                  active={pathname === link.href}
                  onClick={toggleSidebar}
                />
              ))}
            </div>
            <div className="p-4 border-t border-slate-100">
              <button onClick={() => signOut()} className="flex items-center gap-4 w-full p-4 rounded-xl text-red-500 hover:bg-red-50 font-medium">
                <LogOut size={20} /> Keluar
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

// ... (CustomCursor tetap sama)

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    async function initDashboard() {
      try {
        const res = await getStudentDashboardData();
        setData(res);
      } catch (err) {
        console.error(err);
      } finally {
        setTimeout(() => setLoading(false), 800);
      }
    }
    initDashboard();
  }, []);

  return (
    <html lang="id">
      <body className="antialiased overflow-x-hidden">
        <DashboardContext.Provider value={{
          isSidebarOpen,
          toggleSidebar: () => setSidebarOpen(!isSidebarOpen),
          hasTested: data?.hasTested || false,
          currentUser: data?.user || null,
          latestAssessment: data?.latestAssessment || null,
          loading
        }}>
          <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-blue-200">
            {/* CustomCursor dipindah ke dalam body */}
            <AnimatePresence mode="wait">
              {loading ? (
                <motion.div key="loading" initial={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[999] flex flex-col items-center justify-center bg-white text-center">
                  <motion.div animate={{ scale: [1, 1.1, 1], opacity: [1, 0.5, 1] }} transition={{ repeat: Infinity, duration: 2 }}>
                    <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center shadow-2xl mb-6 mx-auto">
                       <img src="/logo.svg" className="w-10 h-10 invert brightness-0" alt="Logo" />
                    </div>
                    <Loader2 className="animate-spin text-blue-600 mx-auto mb-2" size={24} />
                    <p className="font-bold tracking-widest text-[10px] uppercase text-slate-400">Memuat Data Futulenta</p>
                  </motion.div>
                </motion.div>
              ) : (
                <motion.div key="content" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col min-h-screen">
                  <TopNavigation />
                  <MobileSidebar />
                  <main className="flex-1">
                    {children}
                  </main>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </DashboardContext.Provider>
      </body>
    </html>
  );
}