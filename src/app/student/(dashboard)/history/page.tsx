'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowLeft, Calendar, Clock, ChevronRight, Star, 
  BrainCircuit, Briefcase, TrendingUp, CheckCircle2, Zap, 
  Download, Share2, MoreVertical
} from 'lucide-react';

// ============================================================================
// 1. DATA SIMULASI (SESUAI SCHEMA PRISMA)
// ============================================================================

// Tipe data sesuai model Assessment di Prisma
interface AssessmentHistory {
  id: string;
  createdAt: string;
  summary: string;
  personality: string;
  iqScore: number;
  careerMatches: string[];
  // Data detail JSONB
  testData: {
    domains: { label: string; value: number; color: string }[];
  };
  strengths: string[];
  advice: string[];
}

const mockHistory: AssessmentHistory[] = [
  {
    id: "assess-001",
    createdAt: "2026-02-14T10:00:00Z",
    personality: "The Technical Thinker",
    iqScore: 115,
    summary: "Anda memiliki keseimbangan luar biasa antara logika sistematis dan kemampuan eksekusi teknis.",
    careerMatches: ["Network Engineer", "System Administrator", "Cloud Architect"],
    testData: {
      domains: [
        { label: "Logika", value: 85, color: "bg-blue-600" },
        { label: "Kreativitas", value: 45, color: "bg-purple-500" },
        { label: "Teknis", value: 70, color: "bg-cyan-500" },
      ]
    },
    strengths: ["Analisis Logis", "Troubleshooting"],
    advice: ["Pelajari Cisco Packet Tracer", "Ikuti sertifikasi MTCNA"]
  },
  {
    id: "assess-002",
    createdAt: "2025-08-20T14:30:00Z",
    personality: "The Creative Solver",
    iqScore: 112,
    summary: "Anda cenderung menyukai pemecahan masalah dengan pendekatan visual dan artistik.",
    careerMatches: ["UI/UX Designer", "Frontend Developer", "Digital Marketer"],
    testData: {
      domains: [
        { label: "Logika", value: 60, color: "bg-blue-600" },
        { label: "Kreativitas", value: 88, color: "bg-purple-500" },
        { label: "Teknis", value: 50, color: "bg-cyan-500" },
      ]
    },
    strengths: ["Visualisasi Ide", "Empati User"],
    advice: ["Pelajari Figma & Adobe XD", "Pahami prinsip dasar UX Research"]
  }
];

// ============================================================================
// 2. COMPONENTS
// ============================================================================

const formatDate = (dateString: string) => {
  const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric' };
  return new Date(dateString).toLocaleDateString('id-ID', options);
};

// --- VIEW 1: LIST RIWAYAT ---
const HistoryList = ({ onSelect }: { onSelect: (id: string) => void }) => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Riwayat Asesmen</h1>
          <p className="text-slate-500 text-sm">Lihat kembali perjalanan penemuan potensimu.</p>
        </div>
        <div className="bg-blue-50 text-blue-600 px-4 py-2 rounded-full text-xs font-bold">
          {mockHistory.length} Tes Selesai
        </div>
      </div>

      <div className="grid gap-4">
        {mockHistory.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            onClick={() => onSelect(item.id)}
            className="group bg-white p-6 rounded-2xl border border-slate-200 hover:border-blue-300 hover:shadow-lg hover:shadow-blue-500/10 transition-all cursor-pointer relative overflow-hidden"
          >
            {/* Hover Effect Bar */}
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-blue-600 opacity-0 group-hover:opacity-100 transition-opacity" />

            <div className="flex flex-col md:flex-row justify-between items-center gap-6">
              
              {/* Kolom Kiri: Info Utama */}
              <div className="flex items-center gap-5 w-full md:w-auto">
                <div className="w-16 h-16 rounded-2xl bg-blue-50 flex items-col flex-col items-center justify-center text-blue-600 shrink-0 border border-blue-100">
                  <span className="text-lg font-bold">{new Date(item.createdAt).getDate()}</span>
                  <span className="text-[10px] uppercase font-bold tracking-wider">{new Date(item.createdAt).toLocaleString('default', { month: 'short' })}</span>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-bold text-slate-800 text-lg">{item.personality}</h3>
                    {idx === 0 && <span className="bg-green-100 text-green-700 text-[10px] px-2 py-0.5 rounded-full font-bold">Terbaru</span>}
                  </div>
                  <p className="text-slate-500 text-sm line-clamp-1">{item.summary}</p>
                  
                  <div className="flex items-center gap-4 mt-3 text-xs text-slate-400 font-medium">
                    <span className="flex items-center gap-1"><Clock size={12} /> {new Date(item.createdAt).toLocaleTimeString('id-ID', {hour: '2-digit', minute:'2-digit'})} WIB</span>
                    <span className="flex items-center gap-1"><BrainCircuit size={12} /> IQ: {item.iqScore}</span>
                  </div>
                </div>
              </div>

              {/* Kolom Kanan: Matches & Arrow */}
              <div className="flex items-center gap-6 w-full md:w-auto justify-between md:justify-end">
                <div className="text-right hidden md:block">
                  <p className="text-xs text-slate-400 font-bold uppercase mb-1">Top Match</p>
                  <div className="flex gap-2">
                    {item.careerMatches.slice(0, 2).map((match, i) => (
                      <span key={i} className="px-2 py-1 bg-slate-100 rounded-lg text-xs font-semibold text-slate-600">
                        {match}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="w-10 h-10 rounded-full bg-slate-50 group-hover:bg-blue-600 flex items-center justify-center transition-colors">
                  <ChevronRight size={20} className="text-slate-400 group-hover:text-white" />
                </div>
              </div>

            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

// --- VIEW 2: DETAIL RIWAYAT ([id]) ---
const HistoryDetail = ({ id, onBack }: { id: string; onBack: () => void }) => {
  // Simulasi fetch data by ID
  const data = mockHistory.find(h => h.id === id);

  if (!data) return <div>Data tidak ditemukan</div>;

  return (
    <motion.div 
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 50 }}
      className="space-y-8"
    >
      {/* Header Detail */}
      <div className="flex items-center justify-between">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-slate-500 hover:text-blue-600 transition-colors font-medium"
        >
          <ArrowLeft size={20} /> Kembali ke Riwayat
        </button>
        <div className="flex gap-3">
          <button className="p-2 text-slate-400 hover:bg-slate-100 rounded-lg" title="Share">
            <Share2 size={20} />
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-lg text-sm font-bold hover:bg-slate-800 transition-colors">
            <Download size={16} /> Download PDF
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Kolom Kiri: Summary Card */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-8 text-white relative overflow-hidden shadow-xl">
            <div className="absolute top-0 right-0 w-40 h-40 bg-blue-500/20 rounded-full blur-3xl"></div>
            
            <div className="relative z-10">
              <div className="flex items-center gap-2 text-blue-300 text-xs font-bold uppercase tracking-wider mb-6">
                <Calendar size={14} /> {formatDate(data.createdAt)}
              </div>
              
              <h2 className="text-3xl font-bold mb-2">{data.personality}</h2>
              <div className="flex items-center gap-2 mb-6">
                <span className="px-3 py-1 rounded-full bg-white/10 text-xs font-semibold">IQ: {data.iqScore}</span>
                <span className="px-3 py-1 rounded-full bg-green-500/20 text-green-300 text-xs font-semibold">Valid</span>
              </div>

              <p className="text-slate-300 text-sm leading-relaxed mb-6">
                {data.summary}
              </p>

              <div className="pt-6 border-t border-white/10">
                <p className="text-xs text-slate-400 font-bold uppercase mb-3">Dominasi Skill</p>
                <div className="space-y-3">
                  {data.testData.domains.map((d, i) => (
                    <div key={i}>
                      <div className="flex justify-between text-xs mb-1">
                        <span>{d.label}</span>
                        <span>{d.value}%</span>
                      </div>
                      <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                        <div className="h-full rounded-full bg-blue-400" style={{ width: `${d.value}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Kolom Kanan: Detail Matches & Advice */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Career Matches */}
          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm">
            <h3 className="font-bold text-slate-800 mb-6 flex items-center gap-2">
              <Briefcase className="text-blue-600" size={20} /> Rekomendasi Karier
            </h3>
            <div className="grid md:grid-cols-3 gap-4">
              {data.careerMatches.map((match, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-slate-50 border border-slate-100 flex flex-col items-center text-center hover:bg-blue-50 hover:border-blue-100 transition-colors">
                  <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm mb-3 text-blue-600">
                    <Star size={18} fill="currentColor" className="opacity-50" />
                  </div>
                  <span className="font-bold text-slate-700 text-sm">{match}</span>
                  <span className="text-xs text-slate-400 mt-1">High Match</span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Strengths */}
            <div className="bg-green-50 rounded-3xl p-6 border border-green-100">
              <h3 className="font-bold text-green-800 mb-4 flex items-center gap-2">
                <CheckCircle2 size={18} /> Kekuatan
              </h3>
              <ul className="space-y-3">
                {data.strengths.map((s, i) => (
                  <li key={i} className="flex gap-3 text-sm text-green-700 font-medium">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-500 mt-1.5 shrink-0" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>

            {/* Advice */}
            <div className="bg-blue-50 rounded-3xl p-6 border border-blue-100">
              <h3 className="font-bold text-blue-800 mb-4 flex items-center gap-2">
                <Zap size={18} /> Saran
              </h3>
              <ul className="space-y-3">
                {data.advice.map((a, i) => (
                  <li key={i} className="flex gap-3 text-sm text-blue-700 font-medium">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 shrink-0" />
                    {a}
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>
      </div>
    </motion.div>
  );
};

// ============================================================================
// 3. MAIN PAGE (CONTROLLER)
// ============================================================================

export default function HistoryPage() {
  const [view, setView] = useState<'list' | 'detail'>('list');
  const [selectedId, setSelectedId] = useState<string | null>(null);

  // Handler: Pindah ke Detail
  const handleSelect = (id: string) => {
    setSelectedId(id);
    setView('detail');
    // Di project asli: router.push(`/dashboard/history/${id}`)
  };

  // Handler: Kembali ke List
  const handleBack = () => {
    setSelectedId(null);
    setView('list');
    // Di project asli: router.back() atau router.push('/dashboard/history')
  };

  return (
    <div className="container mx-auto p-4 lg:p-8 max-w-6xl">
      <AnimatePresence mode="wait">
        {view === 'list' ? (
          <motion.div 
            key="list"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, x: -50 }}
          >
            <HistoryList onSelect={handleSelect} />
          </motion.div>
        ) : (
          <motion.div 
            key="detail"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          >
            <HistoryDetail id={selectedId!} onBack={handleBack} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}