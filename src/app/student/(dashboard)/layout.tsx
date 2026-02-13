

'use client';

import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, FileText, Settings, LogOut, Bell, User, Menu, X,
  ChevronDown,
  Loader2
} from 'lucide-react';
import { getStudentDashboardData } from '@/app/actions/dashboard';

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

const NavItemDesktop = ({ icon: Icon, label, active }: any) => (
  <button className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${active ? 'bg-white text-blue-600 shadow-sm ring-1 ring-slate-200' : 'text-slate-500 hover:text-slate-900 hover:bg-white/50'
    }`}>
    <Icon size={18} /> <span>{label}</span>
  </button>
);

const NavItemMobile = ({ icon: Icon, label, onClick, className = "" }: any) => (
  <button onClick={onClick} className={`flex items-center gap-4 w-full p-4 rounded-xl text-left font-medium transition-colors text-slate-600 hover:bg-slate-50 ${className}`}>
    <Icon size={20} /> {label}
  </button>
);

const TopNavigation = () => {
  const { toggleSidebar, hasTested, currentUser } = useDashboard();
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
          <div className="w-10 h-10 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/30 shrink-0">
            <img src={"/logo.svg"} className='w-6 h-6' />
          </div>
          <span className="text-xl font-bold text-slate-800 md:block">Futulenta</span>
        </div>
      </div>

      <nav className="hidden lg:flex items-center gap-1 bg-slate-100/80 p-1.5 rounded-full border border-slate-200">
        <NavItemDesktop icon={LayoutDashboard} label="Dashboard" active />
        <NavItemDesktop icon={FileText} label="Riwayat Tes" />
        <NavItemDesktop icon={User} label="Profil" />
      </nav>

      <div className="flex items-center gap-3 md:gap-5">
        <div className="w-px h-8 bg-slate-200 hidden md:block"></div>
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setProfileOpen(!isProfileOpen)}
            className="flex items-center gap-3 pl-2 cursor-pointer group focus:outline-none"
          >
            <div className="text-right hidden md:block">
              <p className="text-sm font-bold text-slate-800 leading-none group-hover:text-blue-600 transition-colors max-w-[120px] truncate">{currentUser.name}</p>
              <p className="text-xs text-slate-500 mt-1">{currentUser.class.name}</p>
            </div>
            <div className="w-10 h-10 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-full p-0.5 border border-white shadow-sm group-hover:scale-105 transition-transform overflow-hidden">
              <img src={currentUser.image} alt="Profile" className="w-full h-full rounded-full bg-white object-cover" />
            </div>
            <ChevronDown size={16} className={`text-slate-400 transition-transform duration-200 hidden md:block ${isProfileOpen ? 'rotate-180' : ''}`} />
          </button>

          <AnimatePresence>
            {isProfileOpen && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                transition={{ duration: 0.15 }}
                className="absolute right-0 top-full mt-4 w-72 bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden z-50 origin-top-right"
              >
                {/* Mobile Info (Only visible on small screens inside dropdown) */}
                <div className="md:hidden p-4 border-b border-slate-100 bg-slate-50">
                  <p className="font-bold text-slate-900">{currentUser.name}</p>
                  <p className="text-xs text-slate-500">{currentUser.class.name}</p>
                </div>

                <div className="p-2 border-t border-slate-100 mt-1">
                  <button className="flex items-center gap-3 w-full p-3 rounded-xl hover:bg-red-50 text-red-600 transition-colors group">
                    <LogOut size={18} className="group-hover:translate-x-1 transition-transform" />
                    <span className="text-sm font-medium">Keluar Akun</span>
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
  return (
    <AnimatePresence>
      {isSidebarOpen && (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 lg:hidden" onClick={toggleSidebar} />
          <motion.div initial={{ x: "-100%" }} animate={{ x: 0 }} exit={{ x: "-100%" }} transition={{ type: "spring", stiffness: 300, damping: 30 }} className="fixed inset-y-0 left-0 w-72 bg-white z-50 lg:hidden shadow-2xl flex flex-col">
            <div className="p-6 flex justify-between items-center border-b border-slate-100">
              <div className="flex items-center gap-2">
                <img src="/logo.svg" className='w-6 h-6' />
                <span className="font-bold text-xl text-slate-800">Futulenta</span>
              </div>
              <button onClick={toggleSidebar} className="p-2 text-slate-400 hover:text-slate-600 bg-slate-50 rounded-lg"><X size={20} /></button>
            </div>
            <div className="p-4 space-y-1 flex-1 overflow-y-auto">
              <NavItemMobile icon={LayoutDashboard} label="Dashboard" onClick={toggleSidebar} />
              <NavItemMobile icon={FileText} label="Riwayat Tes" onClick={toggleSidebar} />
              <NavItemMobile icon={User} label="Profil Saya" onClick={toggleSidebar} />
            </div>
            <div className="p-4 border-t border-slate-100 bg-slate-50">
              <NavItemMobile icon={LogOut} label="Keluar" className="text-red-500 hover:bg-red-100 hover:text-red-600" />
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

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
        target.closest('button') !== null ||
        target.tagName.toLowerCase() === 'input';
      setIsHovering(!!isClickable);
    };
    window.addEventListener('mousemove', updateMousePosition);
    return () => window.removeEventListener('mousemove', updateMousePosition);
  }, []);

  return (
    <>
      <style>{`
        @media (min-width: 768px) {
          body, button, a, input, select, textarea { cursor: none !important; }
        }
      `}</style>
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

// --- ROOT LAYOUT ---

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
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
        // Beri jeda sedikit agar animasi tidak terlalu cepat (opsional)
        setTimeout(() => setLoading(false), 500);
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
          <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-blue-200 selection:text-blue-900">
            <CustomCursor />
            
            <AnimatePresence mode="wait">
              {loading ? (
                // --- STATE: LOADING (FADE OUT) ---
                <motion.div 
                  key="loading-screen"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0, transition: { duration: 0.5, ease: "easeInOut" } }}
                  className="fixed inset-0 z-[999] flex flex-col items-center justify-center bg-white"
                >
                  <motion.div
                    animate={{ 
                      scale: [1, 1.1, 1],
                      opacity: [1, 0.5, 1]
                    }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="flex flex-col items-center"
                  >
                    <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center shadow-2xl shadow-blue-500/40 mb-6">
                       <img src="/logo.svg" className="w-10 h-10 invert brightness-0" alt="Logo" />
                    </div>
                    <div className="flex items-center gap-3 text-slate-400">
                      <Loader2 className="animate-spin" size={20} />
                      <p className="font-bold tracking-widest text-xs uppercase">Menyiapkan Dashboard</p>
                    </div>
                  </motion.div>
                </motion.div>
              ) : (
                // --- STATE: CONTENT (FADE IN) ---
                <motion.div 
                  key="dashboard-content"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  className="flex flex-col min-h-screen"
                >
                  <TopNavigation />
                  <MobileSidebar />
                  {children}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </DashboardContext.Provider>
      </body>
    </html>
  );
}