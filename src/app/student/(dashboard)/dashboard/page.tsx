'use client';

import { motion, AnimatePresence } from 'framer-motion';
import {
  Award, TrendingUp, BrainCircuit, Target, Briefcase,
  CheckCircle2, Quote, Star, Zap, PenTool, Wrench
} from 'lucide-react';
import { useDashboard } from '../layout';
import Link from 'next/link';

const IconMap: any = {
  "Logic": BrainCircuit,
  "Creative": PenTool,
  "Action": Wrench
};

export default function DashboardPage() {
  const { hasTested, currentUser, latestAssessment } = useDashboard();

  return (
    <main className="container mx-auto p-4 lg:p-8 max-w-7xl flex-1">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm sticky top-24">

            <div className="flex flex-col items-center text-center mb-6">
              <div className="w-28 h-28 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-full p-1.5 mb-4 relative">
                <img src={currentUser.image} alt="Profile" className="w-full h-full rounded-full bg-white object-cover" />
                {currentUser.isVerified && (
                  <div className="absolute bottom-2 right-2 w-6 h-6 bg-blue-500 border-4 border-white rounded-full flex items-center justify-center text-white"><CheckCircle2 size={12} /></div>
                )}
              </div>
              <h2 className="text-xl font-bold text-slate-900 leading-snug">{currentUser.name}</h2>
              <p className="text-slate-500 font-medium text-sm mt-1">{currentUser.school.name}</p>

              <div className="mt-4 px-4 py-2 bg-blue-50/50 rounded-xl border border-blue-100 w-full">
                <p className="text-xs text-blue-400 uppercase font-bold tracking-wider mb-1">Kelas</p>
                <p className="text-sm font-bold text-blue-900">{currentUser.class.name}</p>
              </div>
            </div>

            <div className="mb-6 px-4">
              <div className="flex items-start gap-2 justify-center">
                <Quote size={16} className="text-slate-300 shrink-0 transform rotate-180" />
                <p className="text-sm text-slate-600 italic leading-relaxed text-center w-full">
                  {currentUser.goals[0] || "Belum ada cita-cita yang diset."}
                </p>
              </div>
            </div>

            <div className="border-t border-slate-100 my-6"></div>

            {hasTested && currentUser.personality && (
              <div className="mb-6">
                <div className="flex items-center gap-2 mb-3">
                  <BrainCircuit size={16} className="text-slate-400" />
                  <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Karakteristik</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {currentUser.personality.map((tag: string, idx: number) => (
                    <span key={idx} className="px-3 py-1 rounded-full bg-indigo-50 text-indigo-600 text-xs font-semibold border border-indigo-100">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div>
              <div className="flex items-center gap-2 mb-3">
                <Award size={16} className="text-slate-400" />
                <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Prestasi</p>
              </div>
              {currentUser.achievements.length > 0 ? (
                <div className="space-y-2">
                  {currentUser.achievements.map((item: string, i: number) => (
                <div key={i} className="flex items-center gap-3 p-2 rounded-xl bg-slate-50 border border-slate-100 text-xs font-medium">
                  <Award size={14} className="text-amber-500" /> {item}
                </div>
              ))}
                </div>
              ) : (
                <p className="text-xs text-slate-400 italic">Belum ada prestasi ditambahkan.</p>
              )}
            </div>

          </div>
        </div>

        {/* --- KANAN: KONTEN UTAMA --- */}
        <div className="lg:col-span-8">
          <AnimatePresence mode="wait">
            {!hasTested ? (
              <motion.div key="empty" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                className="h-full min-h-[500px] flex flex-col justify-center items-center text-center bg-white rounded-[2rem] border border-slate-200 border-dashed p-12 relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-64 h-64 bg-blue-100 rounded-full blur-3xl opacity-50 -translate-x-1/2 -translate-y-1/2"></div>
                <div className="absolute bottom-0 right-0 w-64 h-64 bg-cyan-100 rounded-full blur-3xl opacity-50 translate-x-1/2 translate-y-1/2"></div>
                <div className="relative z-10 max-w-lg">
                  <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-3xl flex items-center justify-center mb-8 mx-auto shadow-xl shadow-blue-500/20 rotate-3 transform hover:rotate-6 transition-transform">
                    <Target size={48} className="text-white" />
                  </div>
                  <h3 className="text-3xl font-bold text-slate-900 mb-3">Analisis Belum Tersedia</h3>
                  <p className="text-slate-500 text-lg mb-8 leading-relaxed">
                    Hai <strong>{currentUser.name.split(' ')[0]}</strong>! Data kamu masih kosong, nih. Yuk, mulai tes sekarang untuk mengetahui ringkasan informasi tentang kamu secara detail!
                  </p>
                  <Link href={"/student/assessment"}>
                  <button className="group px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-full font-bold text-lg shadow-xl shadow-blue-600/30 hover:shadow-blue-600/40 transition-all transform hover:-translate-y-1 flex items-center gap-3 mx-auto">
                    Mulai Tes Sekarang!
                  </button>
                  </Link>
                </div>
              </motion.div>
            ) : (
              <motion.div key="results" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
              
              {/* Archetype Card */}
              <div className="bg-slate-900 rounded-[2rem] p-8 text-white relative overflow-hidden shadow-xl">
                <div className="relative z-10">
                  <p className="text-cyan-400 text-xs font-bold uppercase tracking-widest mb-4">Archetype Anda</p>
                  <h2 className="text-3xl font-extrabold mb-4 italic">"{latestAssessment.personality}"</h2>
                  <p className="text-slate-300 leading-relaxed">{latestAssessment.summary}</p>
                </div>
              </div>

              {/* Stats Card */}
              <div className="bg-white rounded-[2rem] p-8 border border-slate-200">
                <h3 className="text-lg font-bold flex items-center gap-2 mb-8"><TrendingUp className="text-blue-600" /> Dominasi Diri</h3>
                <div className="space-y-8">
                   {/* Kita asumsikan ada data IQ Score dan data teknis lain dari database */}
                   <div className="space-y-2">
                      <div className="flex justify-between font-bold text-slate-700">
                         <span>Logika & IQ</span>
                         <span>{latestAssessment.iqScore}%</span>
                      </div>
                      <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden">
                         <motion.div initial={{width:0}} animate={{width:`${latestAssessment.iqScore}%`}} className="h-full bg-blue-600" transition={{duration:1}} />
                      </div>
                   </div>
                </div>
              </div>

              {/* Careers Card */}
              <div>
                <h3 className="text-lg font-bold flex items-center gap-2 mb-6 px-2"><Briefcase className="text-cyan-600" /> Rekomendasi Karir</h3>
                <div className="grid md:grid-cols-3 gap-4">
                  {latestAssessment.careerMatches.map((career: string, i: number) => (
                    <div key={i} className={`p-6 rounded-3xl border ${i === 0 ? 'bg-blue-600 text-white' : 'bg-white text-slate-800'}`}>
                      <Briefcase size={20} className="mb-4 opacity-50" />
                      <p className="font-bold">{career}</p>
                    </div>
                  ))}
                </div>
              </div>

            </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </main>
  );
}