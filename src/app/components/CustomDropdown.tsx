import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Search } from "lucide-react";
import { useState, useRef, useEffect } from "react";

const CustomDropdown = ({ options, valueId, onChange, placeholder }: any) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  // Cari nama berdasarkan ID yang sedang terpilih
  const selectedOption = options.find((opt: any) => opt.id === valueId);

  const filteredOptions = options.filter((opt: { name: string; }) => {
    if (!opt || !opt.name) return false;

    return opt.name.toLowerCase().includes(searchTerm.toLowerCase());
  });

  return (
    <div className="relative w-full">
      <div onClick={() => setIsOpen(!isOpen)} className="w-full bg-transparent border-b-2 py-3 text-xl md:text-3xl flex items-center justify-between cursor-pointer">
        <span className={selectedOption ? 'text-slate-700' : 'text-slate-300 font-medium'}>
          {selectedOption ? selectedOption.name : placeholder}
        </span>
        <ChevronDown className={isOpen ? 'rotate-180 text-blue-500' : ''} />
      </div>
      {/* ... bagian dropdown menu ... */}
      {filteredOptions.map((opt: any) => (
        <button key={opt.id} onClick={() => { onChange(opt.id); setIsOpen(false); }}>
          {opt.name}
        </button>
      ))}
    </div>
  );
};

export default CustomDropdown