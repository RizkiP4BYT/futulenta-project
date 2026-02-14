'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowLeft, Calendar, Clock, ChevronRight, Star, 
  BrainCircuit, Briefcase, Download, Share2, Loader2, SearchX
} from 'lucide-react';
// IMPORT ACTIONS
import { getAssessmentHistory, getAssessmentDetail } from '@/app/actions/history';

export default function HistoryPage() {
  const [view, setView] = useState<'list' | 'detail'>('list');
  const [loading, setLoading] = useState(true);
  const [historyData, setHistoryData] = useState<any[]>([]);
  const [selectedAssessment, setSelectedAssessment] = useState<any>(null);

  // 1. Fetch Riwayat saat mount
  useEffect(() => {
    async function loadHistory() {
      const data = await getAssessmentHistory();
      setHistoryData(data);
      setLoading(false);
    }
    loadHistory();
  }, []);

  // 2. Handler Klik Item (Masuk ke Detail)
  const handleSelect = async (id: string) => {
    setLoading(true);
    const detail = await getAssessmentDetail(id);
    if (detail) {
      setSelectedAssessment(detail);
      setView('detail');
    }
    setLoading(false);
  };

  const handleBack = () => {
    setSelectedAssessment(null);
    setView('list');
  };

  if (loading && view === 'list') {
    return (
      <div className="h-[60vh] flex flex-col items-center justify-center text-slate-400">
        <Loader2 className="animate-spin text-blue-600 mb-4" size={40} />
        <p className="font-medium animate-pulse">Membuka arsip masa depanmu...</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4 lg:p-8 max-w-6xl min-h-screen">
      <AnimatePresence mode="wait">
        {view === 'list' ? (
          <motion.div key="list" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, x: -20 }}>
            {historyData.length > 0 ? (
              <div className="space-y-6">
                <div className="flex justify-between items-center mb-8">
                  <div>
                    <h1 className="text-2xl font-bold text-slate-800">Riwayat Asesmen</h1>
                    <p className="text-slate-500 text-sm">Review kembali hasil pemetaan potensimu.</p>
                  </div>
                  <div className="bg-blue-50 text-blue-600 px-4 py-2 rounded-full text-xs font-bold">
                    {historyData.length} Tes Tersimpan
                  </div>
                </div>

                <div className="grid gap-4">
                  {historyData.map((item, idx) => (
                    <HistoryCard key={item.id} item={item} idx={idx} onSelect={handleSelect} />
                  ))}
                </div>
              </div>
            ) : (
              <EmptyState />
            )}
          </motion.div>
        ) : (
          <motion.div key="detail" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }}>
             <HistoryDetailView data={selectedAssessment} onBack={handleBack} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// --- SUB-COMPONENTS (DIREFACTOR BIAR RAPI) ---

const HistoryCard = ({ item, idx, onSelect }: any) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: idx * 0.05 }}
    onClick={() => onSelect(item.id)}
    className="group bg-white p-6 rounded-2xl border border-slate-200 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-500/5 transition-all cursor-pointer flex flex-col md:flex-row justify-between items-center gap-6"
  >
    <div className="flex items-center gap-5 w-full md:w-auto">
      <div className="w-14 h-14 rounded-2xl bg-slate-50 flex flex-col items-center justify-center text-slate-400 group-hover:bg-blue-600 group-hover:text-white transition-colors border border-slate-100 group-hover:border-blue-500">
        <span className="text-lg font-bold leading-none">{new Date(item.createdAt).getDate()}</span>
        <span className="text-[10px] uppercase font-bold">{new Date(item.createdAt).toLocaleString('default', { month: 'short' })}</span>
      </div>
      <div>
        <h3 className="font-bold text-slate-800">Tes - {new Date(item.createdAt).toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric"})}</h3>
        <p className="text-slate-500 text-xs line-clamp-1">{item.summary}</p>
        <div className="flex gap-3 mt-2 text-[10px] font-bold uppercase tracking-widest text-slate-400">
            <span className="flex items-center gap-1"><BrainCircuit size={12}/> IQ {item.iqScore}</span>
            <span className="flex items-center gap-1"><Clock size={12}/> {new Date(item.createdAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
        </div>
      </div>
    </div>
    <ChevronRight className="text-slate-300 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
  </motion.div>
);

const EmptyState = () => (
  <div className="h-[50vh] flex flex-col items-center justify-center text-center">
    <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mb-4 text-slate-400">
      <SearchX size={40} />
    </div>
    <h3 className="text-xl font-bold text-slate-800">Belum Ada Riwayat</h3>
    <p className="text-slate-500 text-sm max-w-xs mt-2">Kamu belum pernah melakukan asesmen. Ayo mulai tes pertamamu sekarang!</p>
  </div>
);

const HistoryDetailView = ({ data, onBack }: any) => (
  <div className="space-y-8">
    <div className="flex items-center justify-between">
      <button onClick={onBack} className="flex items-center gap-2 text-slate-500 hover:text-blue-600 transition-colors font-medium">
        <ArrowLeft size={20} /> Kembali
      </button>
      <div className="flex gap-2">
        <button className="p-2 bg-white border border-slate-200 rounded-xl text-slate-500 hover:bg-slate-50"><Share2 size={18}/></button>
        <button className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-xl text-sm font-bold hover:bg-slate-800"><Download size={16}/> PDF</button>
      </div>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-1">
        <div className="bg-slate-900 rounded-[2rem] p-8 text-white shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/20 blur-3xl" />
          <p className="text-blue-400 text-[10px] font-bold uppercase tracking-[0.2em] mb-4">Hasil Analisis</p>
          <h2 className="text-3xl font-bold mb-4">{data.personality}</h2>
          <p className="text-slate-400 text-sm leading-relaxed mb-8">{data.summary}</p>
          <div className="space-y-4 pt-6 border-t border-white/10">
            {data.testData.domains.map((d: any, i: number) => (
              <div key={i}>
                <div className="flex justify-between text-xs mb-1 font-medium"><span>{d.label}</span><span>{d.value}%</span></div>
                <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                  <motion.div initial={{width:0}} animate={{width:`${d.value}%`}} className="h-full bg-blue-500" transition={{duration:1, delay:0.5}} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="lg:col-span-2 space-y-6">
        <div className="bg-white rounded-[2rem] p-8 border border-slate-200 shadow-sm">
          <h3 className="font-bold flex items-center gap-2 mb-6"><Briefcase className="text-blue-600" size={20}/> Karir yang Direkomendasikan</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {data.careerMatches.map((m: string, i: number) => (
              <div key={i} className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex flex-col items-center text-center">
                <Star size={16} className="text-amber-400 mb-2" fill="currentColor"/>
                <span className="text-sm font-bold text-slate-700">{m}</span>
              </div>
            ))}
          </div>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-green-50 p-6 rounded-[2rem] border border-green-100">
              <h4 className="font-bold text-green-800 text-sm mb-4">Kekuatan</h4>
              <ul className="space-y-2">
                {data.strengths.map((s: string, i: number) => (
                  <li key={i} className="text-xs text-green-700 flex gap-2"><div className="w-1 h-1 bg-green-500 rounded-full mt-1.5 shrink-0"/> {s}</li>
                ))}
              </ul>
            </div>
            <div className="bg-blue-50 p-6 rounded-[2rem] border border-blue-100">
              <h4 className="font-bold text-blue-800 text-sm mb-4">Saran Pengembangan</h4>
              <ul className="space-y-2">
                {data.advice.map((a: string, i: number) => (
                  <li key={i} className="text-xs text-blue-700 flex gap-2"><div className="w-1 h-1 bg-blue-500 rounded-full mt-1.5 shrink-0"/> {a}</li>
                ))}
              </ul>
            </div>
        </div>
      </div>
    </div>
  </div>
);