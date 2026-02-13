'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowLeft, CheckCircle2, BrainCircuit, Edit3, Loader2 } from 'lucide-react';
import { generateQuestion, submitAssessment } from '@/app/actions/assessment';

type Question = {
    id: string;
    type: 'scale_1_10' | 'hybrid_choice' | 'scenario' | 'essay';
    category: string;
    text: string;
    labels?: { start: string; end: string };
    options?: string[];
};

type Section = {
    id: string;
    title: string;
    subtitle: string;
    questions: Question[];
};

type AssessmentDataType = {
    sections: Section[];
};

const ScaleInput = ({ value, onChange, labels }: { value: number, onChange: (val: number) => void, labels?: { start: string, end: string } }) => {
    return (
        <div className="w-full">
            <div className="flex justify-between mb-4 text-xs font-bold text-slate-400 uppercase tracking-wide">
                <span>{labels?.start || 'Min'}</span>
                <span>{labels?.end || 'Max'}</span>
            </div>
            <div className="flex justify-between gap-1 md:gap-2">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                    <button
                        key={num}
                        onClick={() => onChange(num)}
                        className={`
              w-8 h-10 md:w-12 md:h-14 rounded-lg flex items-center justify-center font-bold text-lg transition-all duration-200
              ${value === num
                                ? 'bg-blue-600 text-white shadow-lg scale-110'
                                : 'bg-slate-100 text-slate-500 hover:bg-blue-100 hover:text-blue-600'}
            `}
                    >
                        {num}
                    </button>
                ))}
            </div>
            {value && (
                <div className="mt-4 text-center text-blue-600 font-medium animate-in fade-in slide-in-from-bottom-2">
                    Pilihanmu: <span className="font-bold text-2xl">{value}</span>
                </div>
            )}
        </div>
    );
};

// --- Input Pilihan Ganda Hybrid ---
const HybridChoiceInput = ({ value, onChange, options }: { value: string, onChange: (val: string) => void, options?: string[] }) => {
    const [isOther, setIsOther] = useState(false);
    const [otherText, setOtherText] = useState("");

    const handleOptionClick = (opt: string) => {
        setIsOther(false);
        onChange(opt);
    };

    const handleOtherClick = () => {
        setIsOther(true);
        onChange(otherText);
    };

    const handleOtherType = (e: React.ChangeEvent<HTMLInputElement>) => {
        setOtherText(e.target.value);
        onChange(e.target.value);
    };

    return (
        <div className="flex flex-col gap-3">
            {options?.map((opt: string, idx: number) => (
                <button
                    key={idx}
                    onClick={() => handleOptionClick(opt)}
                    className={`
            w-full p-4 rounded-xl text-left border-2 transition-all flex items-center justify-between group
            ${value === opt && !isOther
                            ? 'border-blue-500 bg-blue-50 text-blue-700'
                            : 'border-slate-200 hover:border-blue-300 hover:bg-slate-50 text-slate-700'}
          `}
                >
                    <span className="font-medium">{opt}</span>
                    {value === opt && !isOther && <CheckCircle2 size={20} className="text-blue-600" />}
                </button>
            ))}

            <div
                onClick={handleOtherClick}
                className={`
          w-full p-4 rounded-xl border-2 transition-all cursor-pointer
          ${isOther ? 'border-blue-500 bg-blue-50' : 'border-slate-200 hover:border-blue-300 hover:bg-slate-50'}
        `}
            >
                <div className="flex items-center gap-3 mb-2">
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${isOther ? 'border-blue-600' : 'border-slate-300'}`}>
                        {isOther && <div className="w-2.5 h-2.5 rounded-full bg-blue-600" />}
                    </div>
                    <span className={`font-medium ${isOther ? 'text-blue-700' : 'text-slate-700'}`}>Lainnya (Tulis sendiri)</span>
                </div>

                {isOther && (
                    <input
                        type="text"
                        autoFocus
                        value={otherText}
                        onChange={handleOtherType}
                        placeholder="Misal: Suka bongkar radio bekas..."
                        className="w-full bg-white border border-blue-200 rounded-lg p-3 text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-400 placeholder:text-slate-400"
                    />
                )}
            </div>
        </div>
    );
};

// --- Input Esai ---
const EssayInput = ({ value, onChange }: { value: string, onChange: (val: string) => void }) => {
    return (
        <div className="w-full">
            <div className="relative">
                <textarea
                    value={value || ''}
                    onChange={(e) => onChange(e.target.value)}
                    placeholder="Tulis jawabanmu di sini..."
                    className="w-full h-40 bg-white border-2 border-slate-200 rounded-2xl p-5 text-lg text-slate-800 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all resize-none leading-relaxed"
                />
                <div className="absolute bottom-4 right-4 text-xs text-slate-400 flex items-center gap-1">
                    <Edit3 size={12} /> Tekan Shift+Enter untuk baris baru
                </div>
            </div>
        </div>
    );
};

// ============================================================================
// 4. PAGE LOGIC (MAIN COMPONENT)
// ============================================================================

export default function AssessmentPage() {
    const [data, setData] = useState<any>(null); // Menyimpan soal dari Gemini
  const [currentSectionIndex, setCurrentSectionIndex] = useState(0);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, any>>({});
  const [loadingSoal, setLoadingSoal] = useState(true);
  const [isAiProcessing, setIsAiProcessing] = useState(false);

  useEffect(() => {
    async function fetchQuestions() {
      try {
        const res = await generateQuestion();
        console.log(res)
        // @ts-ignore
        if (res.sections) {
          setData(res);
        } else {
          alert("Gagal memuat soal, silahkan refresh.");
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoadingSoal(false);
      }
    }
    fetchQuestions();
  }, []);

  if (loadingSoal) return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center">
      <Loader2 className="animate-spin text-blue-600 mb-4" size={40} />
      <p className="text-slate-500 font-medium animate-pulse">Gemini AI sedang merancang soal untukmu...</p>
    </div>
  );

  const currentSection = data.sections[currentSectionIndex];
  const currentQuestion = currentSection.questions[currentQuestionIndex];
  const totalQuestionsInSection = currentSection.questions.length;
  const totalSections = data.sections.length;
  const globalProgress = ((currentSectionIndex) / totalSections) * 100 + ((currentQuestionIndex + 1) / totalQuestionsInSection) * (100 / totalSections);

  const handleAnswer = (val: any) => {
    setAnswers({ ...answers, [currentQuestion.id]: val });
  };

  const handleNext = async () => {
    if (currentQuestionIndex < totalQuestionsInSection - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      if (currentSectionIndex < totalSections - 1) {
        // Transisi antar section
        setIsAiProcessing(true);
        setTimeout(() => {
          setCurrentSectionIndex(currentSectionIndex + 1);
          setCurrentQuestionIndex(0);
          setIsAiProcessing(false);
        }, 2000); 
      } else {
        // FINISH - SUBMIT KE DB
        handleFinalSubmit();
      }
    }
  };

  const handlePrev = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    } 
  };

  const handleFinalSubmit = async () => {
    setIsAiProcessing(true);
    try {
      const result = await submitAssessment(answers);
      if (result.success) {
        window.location.href = '/student/dashboard';
      } else {
        alert(result.error);
        setIsAiProcessing(false);
      }
    } catch (err) {
      console.error(err);
      setIsAiProcessing(false);
    }
  };

    const renderInput = () => {
        switch (currentQuestion.type) {
            case 'scale_1_10':
                return <ScaleInput value={answers[currentQuestion.id]} onChange={handleAnswer} labels={currentQuestion.labels} />;
            case 'hybrid_choice':
            case 'scenario':
                return <HybridChoiceInput value={answers[currentQuestion.id]} onChange={handleAnswer} options={currentQuestion.options} />;
            case 'essay':
                return <EssayInput value={answers[currentQuestion.id]} onChange={handleAnswer} />;
            default:
                return null;
        }
    };

    if (isAiProcessing) {
        return (
            <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-20"></div>
                <motion.div
                    animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-600/30 rounded-full blur-[100px]"
                />

                <div className="relative z-10 text-center max-w-md px-6">
                    <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                        className="w-20 h-20 mb-8 mx-auto bg-gradient-to-tr from-cyan-400 to-blue-600 rounded-full flex items-center justify-center shadow-[0_0_50px_rgba(37,99,235,0.6)]"
                    >
                        <BrainCircuit size={40} className="text-white" />
                    </motion.div>

                    <h2 className="text-3xl font-bold mb-4">Gemini AI Sedang Menganalisis...</h2>
                    <p className="text-blue-200 text-lg leading-relaxed">
                        "Menarik! Berdasarkan jawabanmu, kami sedang menyusun soal simulasi teknis yang sesuai dengan logikamu."
                    </p>

                    <div className="mt-8 flex justify-center gap-2">
                        {[0, 1, 2].map(i => (
                            <motion.div
                                key={i}
                                animate={{ y: [0, -10, 0] }}
                                transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.2 }}
                                className="w-3 h-3 bg-cyan-400 rounded-full"
                            />
                        ))}
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-900 overflow-hidden relative">

            {/* --- BACKGROUND ANIMATION (LIVING BLUR) --- */}
            <div className="fixed inset-0 pointer-events-none z-0">
                <motion.div
                    animate={{
                        x: [0, 50, 0],
                        y: [0, 30, 0],
                        scale: [1, 1.1, 1]
                    }}
                    transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-blue-300/30 rounded-full blur-[100px]"
                />
                <motion.div
                    animate={{
                        x: [0, -30, 0],
                        y: [0, 50, 0],
                        scale: [1, 1.2, 1]
                    }}
                    transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-cyan-300/30 rounded-full blur-[100px]"
                />
                <motion.div
                    animate={{
                        opacity: [0.2, 0.4, 0.2],
                        scale: [1, 1.1, 1]
                    }}
                    transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-[40%] left-[20%] w-[400px] h-[400px] bg-purple-300/20 rounded-full blur-[120px]"
                />
            </div>

            <header className="fixed top-0 w-full h-2 bg-slate-200 z-50">
                <motion.div
                    className="h-full bg-gradient-to-r from-blue-600 to-cyan-400"
                    animate={{ width: `${globalProgress}%` }}
                    transition={{ duration: 0.5 }}
                />
            </header>

            <div className="fixed top-8 w-full px-6 md:px-12 flex justify-between items-center z-40 pointer-events-none">
                <div className="bg-white/80 backdrop-blur-md px-4 py-2 rounded-full border border-slate-200 shadow-sm flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                    <span className="text-xs font-bold text-slate-600 uppercase tracking-wider">{currentSection.title}</span>
                </div>
                <div className="bg-white/80 backdrop-blur-md px-4 py-2 rounded-full border border-slate-200 shadow-sm text-xs font-bold text-slate-600">
                    Soal {currentQuestionIndex + 1} / {totalQuestionsInSection}
                </div>
            </div>

            <main className="flex-1 flex flex-col items-center justify-center p-6 relative z-10">

                <div className="w-full max-w-2xl relative z-10">
                    <AnimatePresence mode='wait'>
                        <motion.div
                            key={currentQuestion.id}
                            initial={{ x: 50, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            exit={{ x: -50, opacity: 0 }}
                            transition={{ type: "spring", stiffness: 300, damping: 30 }}
                        >
                            <div className="text-center mb-8">
                                <h2 className="text-sm font-bold text-blue-600 uppercase tracking-widest mb-2">{currentSection.title}</h2>
                                <p className="text-slate-400 text-sm">{currentSection.subtitle}</p>
                            </div>

                            <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 md:p-10 shadow-2xl shadow-blue-500/10 border border-white relative">

                                <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-8 leading-snug">
                                    {currentQuestion.text}
                                </h1>

                                <div className="mb-8">
                                    {renderInput()}
                                </div>

                                <div className="flex items-center justify-between pt-6 border-t border-slate-100">
                                    <button
                                        onClick={handlePrev}
                                        disabled={currentQuestionIndex === 0 && currentSectionIndex === 0}
                                        className="text-slate-400 hover:text-slate-600 font-medium text-sm flex items-center gap-2 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                                    >
                                        <ArrowLeft size={18} /> Sebelumnya
                                    </button>

                                    <button
                                        onClick={handleNext}
                                        disabled={!answers[currentQuestion.id] || isAiProcessing}
                                        className={`px-8 py-3 rounded-full font-bold text-white flex items-center gap-2 transition-all ${answers[currentQuestion.id] ? 'bg-blue-600' : 'bg-slate-200'}`}
                                    >
                                        {currentSectionIndex === totalSections - 1 && currentQuestionIndex === totalQuestionsInSection - 1
                                            ? "Selesai & Analisis"
                                            : "Lanjut"}
                                        <ArrowRight size={18} />
                                    </button>

                                    <AnimatePresence>
                                        {isAiProcessing && (
                                            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[100] bg-slate-900 flex items-center justify-center text-white">
                                                <div className="text-center">
                                                    <BrainCircuit size={60} className="mx-auto mb-6 text-cyan-400 animate-pulse" />
                                                    <h2 className="text-2xl font-bold">Menganalisis Jawaban...</h2>
                                                    <p className="text-slate-400 mt-2">Mungkin membutuhkan waktu 1-3 menit.</p>
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>

                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </main>

            <div className="fixed bottom-6 w-full flex justify-center items-center gap-2 pointer-events-none opacity-60 z-20">
                <img src="/logo.svg" className="w-6 h-6" alt="Logo Futulenta" />
                <span className="text-slate-400 font-bold text-lg tracking-widest">FUTULENTA</span>
            </div>

        </div>
    );
}