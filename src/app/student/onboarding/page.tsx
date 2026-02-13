'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    ArrowRight, ArrowLeft, Check, School, GraduationCap,
    User, Calendar, Award, Target, X, ChevronDown, Search, Loader2,
    Sparkles
} from 'lucide-react';
import { getOnboardingOptions, submitOnboardingAction } from '@/app/actions/onboarding';
import CustomCursor from '@/app/components/CustomCursor';
import CustomDatePicker from '@/app/components/CustomDatePicker';
import TagInput from '@/app/components/TagInput';

export default function App() {
    const [step, setStep] = useState(0);
    const [direction, setDirection] = useState(0);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);
    const [isExiting, setIsExiting] = useState(false);

    const [schoolOption, setSchoolOption] = useState<string>("")
    const [classOption, setClassOption] = useState<string>("")
    const [schoolOptions, setSchoolOptions] = useState<any[]>([]);
    const [classOptions, setClassOptions] = useState<any[]>([]);
    const [allClasses, setAllClasses] = useState<any[]>([]);

    const [formData, setFormData] = useState({
        fullName: '',
        birthDate: '',
        schoolId: '',
        classId: '',
        achievements: [],
        goals: []
    });

    useEffect(() => {
        async function loadOptions() {
            const data = await getOnboardingOptions();
            setSchoolOptions(data.schools);
            setAllClasses(data.classes);
        }
        loadOptions();
    }, []);

    useEffect(() => {
        if (schoolOption) {
            setFormData({ ...formData, schoolId: schoolOptions.find(sch => sch.name === schoolOption).id})
            const filtered = allClasses.filter(c => c.schoolId === formData.schoolId);
            setClassOptions(filtered);
            console.log(filtered)
            if (!filtered.find(c => c.id === formData.classId)) {
                setFormData(prev => ({ ...prev, classId: '' }));
            }
        } else {
            setClassOptions([]);
        }
        if (classOption) {
            setFormData({ ...formData, classId: classOptions.find(cl => cl.name === classOption).id})
        }
    }, [schoolOption, classOption]);

    const CustomDropdown = ({ options, value, onChange, placeholder }: any) => {
        const [isOpen, setIsOpen] = useState(false);
        const [searchTerm, setSearchTerm] = useState('');
        const dropdownRef = useRef<HTMLDivElement>(null);
        useEffect(() => {
            const handleClickOutside = (event: MouseEvent) => { if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) setIsOpen(false); };
            document.addEventListener("mousedown", handleClickOutside);
            return () => document.removeEventListener("mousedown", handleClickOutside);
        }, []);
        const filteredOptions = options.filter((opt: { id: string, name: string }) => opt.name.toLowerCase().includes(searchTerm.toLowerCase()));
        return (
            <div className="relative w-full" ref={dropdownRef}>
                <div onClick={() => setIsOpen(!isOpen)} className={`w-full bg-transparent border-b-2 py-3 text-xl md:text-3xl flex items-center justify-between cursor-pointer transition-colors ${isOpen ? 'border-blue-500' : 'border-slate-200'}`}>
                    <span className={value ? 'text-slate-700' : 'text-slate-300 font-medium'}>{value || placeholder}</span>
                    <ChevronDown size={24} className={`text-slate-400 transition-transform duration-300 ${isOpen ? 'rotate-180 text-blue-500' : ''}`} />
                </div>
                <AnimatePresence>
                    {isOpen && (
                        <motion.div initial={{ opacity: 0, y: -10, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -10, scale: 0.98 }} transition={{ duration: 0.2 }} className="absolute top-full left-0 w-full mt-2 bg-white rounded-xl shadow-2xl border border-slate-100 max-h-64 overflow-hidden z-50 flex flex-col">
                            <div className="p-3 border-b border-slate-50 sticky top-0 bg-white z-10">
                                <div className="flex items-center bg-slate-50 rounded-lg px-3 py-2 border border-slate-200 focus-within:border-blue-300 transition-all">
                                    <Search size={18} className="text-slate-400 mr-2" /><input type="text" className="bg-transparent w-full focus:outline-none text-slate-700 text-sm font-medium" placeholder="Cari..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} autoFocus />
                                </div>
                            </div>
                            <div className="overflow-y-auto flex-1 p-1">
                                {filteredOptions.length > 0 ? filteredOptions.map((opt: { id: string, name: string }, idx: number) => (
                                    <button key={idx} onClick={() => { onChange(opt.name); setIsOpen(false); setSearchTerm(''); }} className={`w-full text-left px-4 py-3 text-base rounded-lg transition-colors ${value === opt ? 'bg-blue-50 text-blue-600 font-semibold' : 'text-slate-600 hover:bg-slate-50'}`}>{opt.name}</button>
                                )) : <div className="p-4 text-center text-slate-400 text-sm">Tidak ditemukan.</div>}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        );
    };

    const nextStep = () => {
        if (step < questions.length - 1) {
            setDirection(1);
            setStep(step + 1);
        } else {
            handleFinalSubmit();
        }
    };

    // --- LOGIKA SUBMIT DENGAN TIMEOUT 2 DETIK ---
    const handleFinalSubmit = async () => {
        setIsSubmitting(true);

        try {
            const result = await submitOnboardingAction(formData);

            if (result?.error) {
                alert(result.error);
                setIsSubmitting(false);
                return;
            }

            // 1. Tampilkan Snackbar Berhasil
            setShowSuccess(true);

            // 2. Tunggu 1.5 detik lalu mulai Fade-out layar
            setTimeout(() => {
                setIsExiting(true);
            }, 1500);

            // 3. Total 2.2 detik baru pindah (memberi waktu animasi fade-out)
            setTimeout(() => {
                window.location.href = '/student/dashboard';
            }, 2200);

        } catch (error) {
            console.error(error);
            setIsSubmitting(false);
        }
    };

    const prevStep = () => { if (step > 0) { setDirection(-1); setStep(step - 1); } };

    // ... (Pertanyaan questions tetap sama)
    const questions = [
        {
            id: 'name', icon: User, question: "Siapa nama lengkapmu?", subtext: "Nama ini akan digunakan pada sertifikat dan profilmu.",
            component: <input type="text" value={formData.fullName} onChange={(e) => setFormData({ ...formData, fullName: e.target.value })} placeholder="Ketik namamu..." className="w-full bg-transparent border-b-2 border-slate-200 py-3 text-2xl md:text-4xl text-slate-700 focus:outline-none focus:border-blue-500 transition-colors placeholder:text-slate-300" autoFocus />,
            isValid: formData.fullName.length > 3
        },
        {
            id: 'birthDate', icon: Calendar, question: "Kapan tanggal lahirmu?", subtext: "Kami menyesuaikan analisis berdasarkan jenjang usiamu.",
            component: <CustomDatePicker value={formData.birthDate} onChange={(val: any) => setFormData({ ...formData, birthDate: val })} />,
            isValid: formData.birthDate.length === 10
        },
        {
            id: 'school', icon: School, question: "Di mana kamu bersekolah?", subtext: "Pilih sekolahmu dari daftar yang tersedia.",
            component: (
                <CustomDropdown
                    options={schoolOptions}
                    value={schoolOption}
                    onChange={(val: string) => setSchoolOption(val)}
                    placeholder="Pilih Sekolah..."
                />
            ),
            isValid: formData.schoolId !== ''
        },
        {
            id: 'grade',
            icon: GraduationCap,
            question: "Kelas berapa kamu sekarang?",
            subtext: "Hanya menampilkan kelas yang tersedia di sekolahmu.",
            component: (
                <CustomDropdown
                    options={classOptions}
                    value={classOption}
                    onChange={(val: string) => setClassOption(val)}
                    placeholder={formData.schoolId ? "Pilih Kelas..." : "Pilih sekolah dulu..."}
                />
            ),
            isValid: formData.classId !== ''
        },
        {
            id: 'achievements', icon: Award, question: "Apa saja pencapaianmu?", subtext: "Juara lomba, sertifikat, atau skill yang kamu banggakan.",
            component: <TagInput placeholder="Ketik lalu enter..." tags={formData.achievements} setTags={(tags: any) => setFormData({ ...formData, achievements: tags })} />,
            isValid: true
        },
        {
            id: 'goals', icon: Target, question: "Apa cita-cita terbesarmu?", subtext: "Bebas bermimpi! Tuliskan profesi impianmu.",
            component: <TagInput placeholder="Ketik lalu enter..." tags={formData.goals} setTags={(tags: any) => setFormData({ ...formData, goals: tags })} />,
            isValid: formData.goals.length > 0
        }
    ];

    const currentQ = questions[step];

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col font-sans overflow-hidden relative">
            <CustomCursor />

            {/* --- EFFECT: FULL SCREEN FADE OUT --- */}
            <AnimatePresence>
                {isExiting && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-white z-[100] flex items-center justify-center"
                    >
                        <motion.div
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ delay: 0.2 }}
                        >
                            <img src="/logo.svg" className="w-20 h-20 animate-pulse" alt="Logo" />
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* --- SNACKBAR BERHASIL --- */}
            <AnimatePresence>
                {showSuccess && (
                    <motion.div
                        initial={{ y: 100, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: 100, opacity: 0 }}
                        className="fixed bottom-10 left-0 right-0 z-[60] flex justify-center px-6"
                    >
                        <div className="bg-slate-900 text-white px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-4 border border-slate-700">
                            <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center shadow-lg shadow-green-500/40">
                                <Check size={20} className="text-white" />
                            </div>
                            <div>
                                <p className="font-bold text-sm">Data Berhasil Disimpan!</p>
                                <p className="text-slate-400 text-xs">Menyiapkan dashboard masa depanmu...</p>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Background Decor */}
            <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-blue-100/50 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute bottom-[-20%] left-[-10%] w-[500px] h-[500px] bg-cyan-100/50 rounded-full blur-[100px] pointer-events-none" />

            {/* Progress Bar */}
            <div className="w-full h-1.5 bg-slate-200 fixed top-0 left-0 z-50">
                <motion.div
                    className="h-full bg-gradient-to-r from-blue-600 to-cyan-400"
                    initial={{ width: 0 }}
                    animate={{ width: `${((step + 1) / questions.length) * 100}%` }}
                />
            </div>

            {/* Header */}
            <div className="absolute top-8 w-full flex justify-center items-center z-40">
                <div className="flex items-center gap-3 bg-white/50 backdrop-blur-sm px-6 py-3 rounded-full border border-white/50 shadow-sm">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/30"><img src={"/logo.svg"} className='w-6 h-6' /></div>
                    <div className="flex items-center gap-2"><span className="font-bold text-slate-800 text-lg">Futulenta</span><span className="text-slate-300">|</span><span className="text-slate-500 text-sm font-medium uppercase tracking-wide">Onboarding</span></div>
                </div>
            </div>

            {/* Main Form Content */}
            <div className="container mx-auto px-6 flex-1 flex flex-col justify-center max-w-3xl relative z-10 pt-20">
                <AnimatePresence mode='wait' custom={direction}>
                    <motion.div
                        key={step} custom={direction} initial={{ x: direction > 0 ? 50 : -50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: direction > 0 ? -50 : 50, opacity: 0 }} transition={{ type: "spring", stiffness: 300, damping: 30 }} className="w-full"
                        onKeyDown={(e) => e.key === 'Enter' && currentQ.isValid && nextStep()}
                    >
                        <div className="flex items-center gap-3 mb-6 text-blue-600 font-semibold uppercase tracking-wider text-sm">
                            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-100 text-blue-700">{step + 1}</span>
                            <span>dari {questions.length}</span>
                        </div>

                        <h1 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4 leading-tight">{currentQ.question}</h1>
                        <p className="text-lg text-slate-500 mb-10">{currentQ.subtext}</p>

                        <div className="mb-12">{currentQ.component}</div>

                        <div className="flex items-center gap-4">
                            <button
                                onClick={nextStep} disabled={!currentQ.isValid || isSubmitting}
                                className={`px-8 py-4 rounded-full font-bold text-lg flex items-center gap-2 transition-all transform hover:scale-105 active:scale-95 ${currentQ.isValid ? 'bg-blue-600 text-white shadow-xl shadow-blue-600/30 hover:bg-blue-700' : 'bg-slate-200 text-slate-400 cursor-not-allowed'}`}
                            >
                                {step === questions.length - 1 ? (isSubmitting ? 'Memproses...' : 'Selesai & Masuk') : 'Lanjut'}
                                {isSubmitting ? <Loader2 className="animate-spin" size={20} /> : (step === questions.length - 1 ? <Check size={20} /> : <ArrowRight size={20} />)}
                            </button>
                            {currentQ.isValid && !isSubmitting && (
                                <span className="hidden md:inline-flex items-center text-sm text-slate-400 animate-pulse">Tekan <kbd className="mx-1 px-2 py-0.5 bg-white border border-slate-300 rounded text-xs font-sans">Enter ↵</kbd></span>
                            )}
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>

            {step > 0 && !showSuccess && (
                <div className="fixed bottom-8 left-8 z-20">
                    <button onClick={prevStep} disabled={isSubmitting} className="flex items-center gap-2 text-slate-400 hover:text-blue-600 font-medium transition-colors disabled:opacity-50"><ArrowLeft size={18} /> Kembali</button>
                </div>
            )}
        </div>
    );
}