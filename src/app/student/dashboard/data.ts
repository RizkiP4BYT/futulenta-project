import { PenTool, BrainCircuit, Wrench, Star } from 'lucide-react';

// --- TIPE DATA ---
export interface UserProfile {
  id: string;
  name: string;
  email: string;
  image: string;
  role: string;
  school: { name: string; };
  class: { name: string; };
  isVerified: boolean;
  hasCompletedOnboarding: boolean;
  hasCompletedTest: boolean;
  birthDate: string;
  achievements: string[];
  goals: string[];
  personality?: string[] | null;
  interest?: string | null;
  iqScore?: number | null;
}

// --- DATA DUMMY ---
export const initialUserData: UserProfile = {
  id: "cmlkaj6zx0000t4nivbg43dpm",
  name: "M. Rizki Okta Reza",
  email: "rizkip4bytbest@gmail.com",
  image: "https://lh3.googleusercontent.com/a/ACg8ocLndWA2VvR7TQ6zWbESJqbTLPY_SbRBUmDBrHraHCiRM_v7HRI=s96-c", // Ganti dengan URL gambar valid jika ada
  role: "SISWA",
  school: { name: "SMK Muhammadiyah 1 Palembang" },
  class: { name: "XII TJKT 1" },
  isVerified: false,
  hasCompletedOnboarding: true,
  hasCompletedTest: false,
  birthDate: "2006-02-01",
  achievements: ["Juara 1 LKS Prov Sumsel 2024", "Finalis LKSN SMK Ke-32"],
  goals: ["CEO", "Software Developer", "Teknisi"],
  personality: null,
  interest: null,
  iqScore: null
};

export const updatedUserData: UserProfile = {
  ...initialUserData,
  hasCompletedTest: true,
  personality: ["Ekstrovert", "Berpikir Logis", "Kreatif"],
  interest: "Software Development",
  iqScore: 128
};

export const assessmentData = {
  id: "assess-001",
  userId: "cmlkaj6zx0000t4nivbg43dpm",
  createdAt: new Date().toISOString(),
  summary: "Anda memiliki potensi kepemimpinan yang kuat (CEO) didukung dengan kemampuan teknis yang mendalam (Software Developer). Anda adalah tipe visioner yang mampu mengeksekusi ide.",
  testData: {
    domains: [
      { label: "Logika (Logic)", value: 85, icon: "BrainCircuit", color: "bg-blue-600", text: "text-blue-600", bg: "bg-blue-50" },
      { label: "Kreativitas (Creative)", value: 75, icon: "PenTool", color: "bg-purple-500", text: "text-purple-600", bg: "bg-purple-50" },
      { label: "Kepemimpinan (Social)", value: 90, icon: "Star", color: "bg-amber-500", text: "text-amber-600", bg: "bg-amber-50" },
    ]
  },
  careerDetails: [
    { role: "Software Architect", match: 95, salary: "Rp 15-25jt" },
    { role: "CTO Startup", match: 88, salary: "Rp 20jt+" },
    { role: "IT Consultant", match: 82, salary: "Rp 10-18jt" },
  ],
  strengths: ["Pemecahan Masalah Kompleks", "Komunikasi Publik", "Manajemen Tim"],
  advice: ["Pelajari manajemen proyek (Agile/Scrum)", "Perdalam bahasa pemrograman tingkat lanjut"]
};

// Helper untuk icon
export const getIcon = (iconName: string) => {
  switch (iconName) {
    case 'PenTool': return PenTool;
    case 'BrainCircuit': return BrainCircuit;
    case 'Wrench': return Wrench;
    case 'Star': return Star;
    default: return Star;
  }
};