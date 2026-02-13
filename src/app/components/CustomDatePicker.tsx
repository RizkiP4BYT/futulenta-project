import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Search } from "lucide-react";
import { useState, useRef, useEffect } from "react";

const CustomDropdown = ({ options, value, onChange, placeholder }: any) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const dropdownRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => { if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) setIsOpen(false); };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);
  const filteredOptions = options.filter((opt: string) => opt.toLowerCase().includes(searchTerm.toLowerCase()));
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
                 <Search size={18} className="text-slate-400 mr-2"/><input type="text" className="bg-transparent w-full focus:outline-none text-slate-700 text-sm font-medium" placeholder="Cari..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} autoFocus/>
               </div>
            </div>
            <div className="overflow-y-auto flex-1 p-1">
              {filteredOptions.length > 0 ? filteredOptions.map((opt: string, idx: number) => (
                <button key={idx} onClick={() => { onChange(opt); setIsOpen(false); setSearchTerm(''); }} className={`w-full text-left px-4 py-3 text-base rounded-lg transition-colors ${value === opt ? 'bg-blue-50 text-blue-600 font-semibold' : 'text-slate-600 hover:bg-slate-50'}`}>{opt}</button>
              )) : <div className="p-4 text-center text-slate-400 text-sm">Tidak ditemukan.</div>}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const CustomDatePicker = ({ value, onChange }: any) => {
  const [year, month, day] = value ? value.split('-') : ['', '', ''];
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 40 }, (_, i) => (currentYear - 6 - i).toString());
  const months = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
  const handleUpdate = (type: 'd' | 'm' | 'y', val: string) => {
    let d = type === 'd' ? val : day;
    let m = type === 'm' ? String(months.indexOf(val) + 1).padStart(2, '0') : month;
    let y = type === 'y' ? val : year;
    if (m && y) { const daysInMonth = new Date(parseInt(y), parseInt(m), 0).getDate(); if (parseInt(d) > daysInMonth) d = ''; }
    onChange(`${y}-${m}-${d}`);
  };
  const maxDays = (month && year) ? new Date(parseInt(year), parseInt(month), 0).getDate() : 31;
  const days = Array.from({ length: maxDays }, (_, i) => (i + 1).toString().padStart(2, '0'));
  return (
    <div className="flex gap-4 md:gap-6 w-full">
      <div className="w-1/4"><CustomDropdown options={days} value={day} onChange={(val: any) => handleUpdate('d', val)} placeholder="Tgl" /></div>
      <div className="w-2/4"><CustomDropdown options={months} value={month ? months[parseInt(month)-1] : ''} onChange={(val: any) => handleUpdate('m', val)} placeholder="Bulan" /></div>
      <div className="w-1/3"><CustomDropdown options={years} value={year} onChange={(val: any) => handleUpdate('y', val)} placeholder="Tahun" /></div>
    </div>
  );
};

export default CustomDatePicker