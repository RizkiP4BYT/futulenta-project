'use client';

import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
    Mail,
    Lock,
    Eye,
    EyeOff,
    ArrowLeft,
    User,
    Fingerprint,
    AlertCircle
} from 'lucide-react';
import { registerStudent } from '@/app/actions/register';
import { loginGoogle } from '@/app/actions/login';

const Link = ({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) => (
    <a href={href} className={className}>
        {children}
    </a>
);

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
          body, button, a, input, select, textarea {
            cursor: none !important;
          }
        }
      `}</style>
            <motion.div
                className="fixed top-0 left-0 w-3 h-3 bg-blue-600 rounded-full pointer-events-none z-[9999] hidden md:block"
                style={{ x: mousePosition.x - 6, y: mousePosition.y - 6 }}
            />
            <motion.div
                className="fixed top-0 left-0 border border-blue-400 rounded-full pointer-events-none z-[9998] mix-blend-difference hidden md:block"
                animate={{
                    x: mousePosition.x - (isHovering ? 24 : 12),
                    y: mousePosition.y - (isHovering ? 24 : 12),
                    width: isHovering ? 48 : 24,
                    height: isHovering ? 48 : 24,
                    backgroundColor: isHovering ? 'rgba(59, 130, 246, 0.2)' : 'transparent',
                    borderColor: isHovering ? 'rgba(59, 130, 246, 0.8)' : 'rgba(59, 130, 246, 0.4)',
                }}
                transition={{ type: "spring", stiffness: 500, damping: 28, mass: 0.5 }}
            />
        </>
    );
};

const GoogleLogo = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M23.52 12.29C23.52 11.43 23.44 10.63 23.3 9.86H12V14.51H18.46C18.18 15.99 17.33 17.24 16.06 18.09V21.05H19.93C22.2 18.96 23.52 15.89 23.52 12.29Z" fill="#4285F4" />
        <path d="M12 24C15.24 24 17.96 22.92 19.93 21.05L16.06 18.09C14.99 18.81 13.62 19.24 12 19.24C8.87 19.24 6.22 17.13 5.27 14.28H1.27V17.38C3.25 21.31 7.31 24 12 24Z" fill="#34A853" />
        <path d="M5.27 14.28C5.03 13.56 4.9 12.79 4.9 12C4.9 11.21 5.03 10.44 5.27 9.72V6.62H1.27C0.46 8.23 0 10.06 0 12C0 13.94 0.46 15.77 1.27 17.38L5.27 14.28Z" fill="#FBBC05" />
        <path d="M12 4.76C13.76 4.76 15.34 5.37 16.58 6.56L20.01 3.13C17.96 1.22 15.24 0 12 0C7.31 0 3.25 2.69 1.27 6.62L5.27 9.72C6.22 6.87 8.87 4.76 12 4.76Z" fill="#EA4335" />
    </svg>
);

const App = () => {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [isGoogleLoading, setIsGoogleLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');

    const handleRegister = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (isLoading) return;

        const formData = new FormData(e.currentTarget);
        const password = formData.get('password') as string;
        const confirmPassword = formData.get('confirmPassword') as string;

        if (password !== confirmPassword) {
            setErrorMessage('Kata sandi konfirmasi tidak cocok.');
            return;
        }

        setIsLoading(true);
        setErrorMessage('');

        try {
            const result = await registerStudent(formData);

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

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="w-full min-h-screen flex flex-col md:flex-row relative z-10"
            >
                <div className="hidden md:flex md:w-1/2 lg:w-[45%] bg-blue-600 relative p-12 lg:p-16 flex-col justify-between overflow-hidden text-white">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-indigo-700 opacity-100 z-0"></div>
                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 z-0"></div>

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

                    <div className="relative z-10">
                        <Link href="/" className="flex items-center gap-3 mb-2 w-fit">
                            <div className="w-10 h-10 bg-white/80 rounded-xl flex items-center justify-center border border-white/20">
                                <img src={"/logo.svg"} className='w-7 h-7' />
                            </div>
                            <span className="text-2xl font-bold tracking-tight">Futulenta</span>
                        </Link>
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/30 border border-blue-400/30 backdrop-blur-sm text-sm font-medium text-blue-100 mt-2">
                            Registrasi Akun Siswa
                        </div>
                    </div>

                    <div className="relative z-10">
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
                                    <h3 className="font-bold text-lg">Langkah Awal</h3>
                                    <p className="text-blue-100 text-sm">Temukan bakat terpendammu</p>
                                </div>
                            </div>
                            <div className="h-2 bg-black/20 rounded-full overflow-hidden">
                                <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: "25%" }}
                                    transition={{ duration: 1.5, delay: 0.5 }}
                                    className="h-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.8)]"
                                />
                            </div>
                        </motion.div>

                        <h2 className="text-4xl lg:text-5xl font-extrabold leading-tight mb-4 text-white">
                            Siap Mengetahui <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-white">Jati Dirimu?</span>
                        </h2>
                        <p className="text-blue-100/80 leading-relaxed max-w-sm text-lg">
                            Bergabunglah dengan ribuan siswa lainnya dan dapatkan analisis karakter berbasis AI paling akurat.
                        </p>
                    </div>

                    <div className="relative z-10 text-xs text-blue-200/60 font-medium tracking-wide">
                        © 2026 FUTULENTA EDUCATION PLATFORM
                    </div>
                </div>

                <div className="w-full md:w-1/2 lg:w-[55%] flex flex-col justify-center bg-white relative">
                    <div className="w-full h-full overflow-y-auto">
                        <div className="min-h-full flex flex-col justify-center p-8 md:p-16 lg:p-24">
                            <div className="max-w-md mx-auto w-full">
                                <Link href="/" className="inline-flex items-center gap-2 text-slate-400 hover:text-blue-600 transition-colors mb-8 text-sm font-medium group cursor-pointer">
                                    <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                                    Kembali ke Beranda
                                </Link>

                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.1 }}
                                >
                                    <h1 className="text-4xl font-extrabold text-slate-900 mb-2 tracking-tight">Daftar Akun</h1>
                                    <p className="text-slate-500 mb-10 text-lg">Lengkapi data untuk memulai asesmen.</p>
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

                                <button
                                    onClick={handleGoogleLogin}
                                    disabled={isGoogleLoading}
                                    className="w-full flex items-center justify-center gap-3 py-3.5 px-4 bg-white border border-slate-200 rounded-xl shadow-sm hover:shadow-md hover:border-blue-200 hover:bg-slate-50 transition-all duration-300 mb-8 group active:scale-[0.98]"
                                >
                                    {isGoogleLoading ? (
                                        <div className="w-5 h-5 border-2 border-slate-200 border-t-blue-600 rounded-full animate-spin" />
                                    ) : (
                                        <div className="flex items-center justify-center gap-3">
                                            <GoogleLogo />
                                            <span className="text-slate-600 font-bold group-hover:text-slate-800 transition-colors">Daftar dengan Google</span>
                                        </div>
                                    )}
                                </button>

                                <div className="relative flex items-center gap-4 mb-8">
                                    <div className="h-px bg-slate-200 flex-1"></div>
                                    <span className="text-slate-400 text-xs font-bold uppercase tracking-wider">atau dengan email</span>
                                    <div className="h-px bg-slate-200 flex-1"></div>
                                </div>

                                <form onSubmit={handleRegister} className="space-y-5">
                                    <div className="group">
                                        <label className="block text-sm font-bold text-slate-700 mb-1.5 ml-1">Nama Lengkap</label>
                                        <div className="relative">
                                            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors">
                                                <User size={20} />
                                            </div>
                                            <input
                                                type="text"
                                                name="name"
                                                placeholder="Masukkan nama lengkapmu"
                                                className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all placeholder:text-slate-400 text-slate-800 font-medium"
                                                required
                                            />
                                        </div>
                                    </div>

                                    <div className="group">
                                        <label className="block text-sm font-bold text-slate-700 mb-1.5 ml-1">Email Address</label>
                                        <div className="relative">
                                            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors">
                                                <Mail size={20} />
                                            </div>
                                            <input
                                                type="email"
                                                name="email"
                                                placeholder="nama@smk.belajar.id"
                                                className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all placeholder:text-slate-400 text-slate-800 font-medium"
                                                required
                                            />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                        <div className="group">
                                            <label className="block text-sm font-bold text-slate-700 mb-1.5 ml-1">Kata Sandi</label>
                                            <div className="relative">
                                                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors">
                                                    <Lock size={20} />
                                                </div>
                                                <input
                                                    type={showPassword ? "text" : "password"}
                                                    name="password"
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

                                        <div className="group">
                                            <label className="block text-sm font-bold text-slate-700 mb-1.5 ml-1">Konfirmasi</label>
                                            <div className="relative">
                                                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors">
                                                    <Lock size={20} />
                                                </div>
                                                <input
                                                    type={showConfirmPassword ? "text" : "password"}
                                                    name="confirmPassword"
                                                    placeholder="••••••••"
                                                    className="w-full pl-12 pr-12 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all placeholder:text-slate-400 text-slate-800 font-medium"
                                                    required
                                                />
                                                <button
                                                    type="button"
                                                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors p-1"
                                                >
                                                    {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                                </button>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-3 pt-2">
                                        <input type="checkbox" className="w-5 h-5 mt-0.5 rounded border-slate-300 text-blue-600 focus:ring-blue-500" required />
                                        <span className="text-sm text-slate-500 font-medium leading-relaxed">
                                            Saya setuju dengan <a href="#" className="text-blue-600 font-bold hover:underline">Syarat & Ketentuan</a> serta <a href="#" className="text-blue-600 font-bold hover:underline">Kebijakan Privasi</a> Futulenta.
                                        </span>
                                    </div>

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
                                            <span>Buat Akun Sekarang</span>
                                        )}
                                    </motion.button>
                                </form>

                                <p className="mt-10 text-center text-slate-500 text-sm">
                                    Sudah memiliki akun?{' '}
                                    <Link href="/student/login" className="text-blue-600 font-bold hover:underline">
                                        Masuk di sini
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

export default App;

function loginStudent(formData: FormData) {
    throw new Error('Function not implemented.');
}
