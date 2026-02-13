'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Award, TrendingUp, BrainCircuit, Target, Briefcase, 
  CheckCircle2, Quote, Star, Zap 
} from 'lucide-react';
import { assessmentData, getIcon } from './data'; // Import data & helper
import { useDashboard } from './layout'; // Import hook dari layout

export default function DashboardPage() {
  // Ambil data user dari Context Layout
  const { hasTested, currentUser } = useDashboard();

  return (
    <main className="container mx-auto p-4 lg:p-8 max-w-7xl flex-1">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* --- KIRI: PROFIL CARD --- */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm sticky top-24">
            
            <div className="flex flex-col items-center text-center mb-6">
              <div className="w-28 h-28 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-full p-1.5 mb-4 relative">
                <img src={currentUser.image} alt="Profile" className="w-full h-full rounded-full bg-white object-cover" />
                {currentUser.isVerified && (
                  <div className="absolute bottom-2 right-2 w-6 h-6 bg-blue-500 border-4 border-white rounded-full flex items-center justify-center text-white shadow-sm" title="Terverifikasi">
                    <CheckCircle2 size={12} />
                  </div>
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
                  {currentUser.achievements.map((badge, idx) => (
                    <div key={idx} className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-50 border border-slate-100 hover:bg-slate-100 transition-colors">
                      <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center text-amber-600 shrink-0 border border-amber-200">
                        <Award size={16} />
                      </div>
                      <span className="text-xs text-slate-700 font-medium leading-snug">{badge}</span>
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
                    Hai <strong>{currentUser.name.split(' ')[0]}</strong>! Data Assessment kamu masih kosong. Yuk, mulai tes sekarang untuk mengetahui <strong>Personality, Interest, dan IQ Score</strong> kamu secara detail.
                  </p>
                  <button className="group px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-full font-bold text-lg shadow-xl shadow-blue-600/30 hover:shadow-blue-600/40 transition-all transform hover:-translate-y-1 flex items-center gap-3 mx-auto">
                    <Zap size={20} fill="currentColor" className="group-hover:text-yellow-300 transition-colors" />
                    Mulai Asesmen Sekarang
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.div key="results" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
                
                <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
                  className="bg-slate-900 rounded-[2rem] p-8 md:p-10 text-white relative overflow-hidden shadow-2xl shadow-slate-900/20"
                >
                  <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-gradient-to-br from-blue-600/30 to-cyan-500/30 rounded-full blur-[80px] pointer-events-none"></div>
                  <div className="absolute bottom-0 left-0 w-[200px] h-[200px] bg-purple-600/20 rounded-full blur-[60px] pointer-events-none"></div>
                  
                  <div className="relative z-10">
                    <div className="flex flex-wrap gap-3 mb-6">
                      <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/10 text-sm font-bold uppercase tracking-wider text-cyan-300 shadow-sm">
                        <Star size={14} fill="currentColor" /> Interest: {currentUser.interest}
                      </div>
                      <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/10 text-sm font-bold uppercase tracking-wider text-amber-300 shadow-sm">
                        <BrainCircuit size={14} /> IQ Score: {currentUser.iqScore}
                      </div>
                    </div>
                    
                    <h2 className="text-2xl md:text-3xl font-extrabold mb-4 leading-tight">
                      Ringkasan Profil Kamu:
                    </h2>
                    <p className="text-slate-300 text-lg leading-relaxed max-w-3xl">
                      {assessmentData.summary}
                    </p>
                  </div>
                </motion.div>

                <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.1 }}
                  className="bg-white rounded-[2rem] p-8 border border-slate-200 shadow-sm"
                >
                  <div className="flex items-center justify-between mb-8">
                    <div>
                      <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                        <TrendingUp size={24} className="text-blue-600" />
                        Dominasi Diri
                      </h3>
                      <p className="text-slate-500 text-sm mt-1">Distribusi kekuatan berdasarkan hasil tes.</p>
                    </div>
                  </div>
                  
                  <div className="space-y-8">
                    {assessmentData.testData.domains.map((domain, idx) => {
                      const Icon = getIcon(domain.icon);
                      return (
                        <div key={idx} className="group">
                          <div className="flex justify-between items-end mb-3">
                            <div className="flex items-center gap-4">
                              <div className={`p-3 rounded-2xl ${domain.bg} ${domain.text} bg-opacity-50 group-hover:bg-opacity-100 transition-colors`}>
                                <Icon size={24} />
                              </div>
                              <div><span className="block font-bold text-slate-800 text-lg">{domain.label}</span></div>
                            </div>
                            <span className={`text-2xl font-bold ${domain.text}`}>{domain.value}%</span>
                          </div>
                          <div className="w-full bg-slate-100 rounded-full h-4 overflow-hidden shadow-inner">
                            <motion.div initial={{ width: 0 }} animate={{ width: `${domain.value}%` }} transition={{ duration: 1.5, delay: 0.2 + (idx * 0.1), ease: "easeOut" }} className={`h-full rounded-full ${domain.color} shadow-lg`} />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </motion.div>

                <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }}>
                  <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2 px-2">
                    <Briefcase size={24} className="text-cyan-600" />
                    Rekomendasi Profesi
                  </h3>
                  <div className="grid md:grid-cols-3 gap-6">
                    {assessmentData.careerDetails.map((job, idx) => (
                      <div key={idx} className={`p-6 rounded-[2rem] border transition-all cursor-pointer group hover:-translate-y-2 duration-300 ${idx === 0 ? 'bg-blue-600 text-white shadow-xl shadow-blue-600/30 border-blue-500' : 'bg-white border-slate-200 hover:border-blue-300 hover:shadow-lg'}`}>
                        <div className="flex justify-between items-start mb-6">
                          <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-sm ${idx === 0 ? 'bg-white/20 text-white' : 'bg-slate-50 text-slate-600 group-hover:bg-blue-50 group-hover:text-blue-600'}`}>
                            <Briefcase size={24} />
                          </div>
                          <div className={`px-3 py-1 rounded-full text-xs font-bold ${idx === 0 ? 'bg-white/20 text-white' : 'bg-green-50 text-green-700 border border-green-100'}`}>
                            {job.match}% Match
                          </div>
                        </div>
                        <h4 className={`font-bold text-xl mb-2 ${idx === 0 ? 'text-white' : 'text-slate-800'}`}>{job.role}</h4>
                      </div>
                    ))}
                  </div>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-6">
                  <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.3 }}
                    className="bg-green-50 rounded-[2rem] p-8 border border-green-100"
                  >
                    <h3 className="font-bold text-green-800 mb-4 flex items-center gap-2">
                      <CheckCircle2 size={20} /> Kekuatan Utama (Strengths)
                    </h3>
                    <ul className="space-y-3">
                      {assessmentData.strengths.map((item, i) => (
                        <li key={i} className="flex items-start gap-3 text-green-700 text-sm font-medium">
                          <div className="w-1.5 h-1.5 rounded-full bg-green-500 mt-2 shrink-0"></div>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </motion.div>

                  <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.4 }}
                    className="bg-blue-50 rounded-[2rem] p-8 border border-blue-100"
                  >
                    <h3 className="font-bold text-blue-800 mb-4 flex items-center gap-2">
                      <Zap size={20} /> Saran Pengembangan (Advice)
                    </h3>
                    <ul className="space-y-3">
                      {assessmentData.advice.map((item, i) => (
                        <li key={i} className="flex items-start gap-3 text-blue-700 text-sm font-medium">
                          <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2 shrink-0"></div>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </div>

              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </main>
  );
}