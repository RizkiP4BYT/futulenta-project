import { motion } from "framer-motion";
import { X } from "lucide-react";
import { useState } from "react";

const TagInput = ({ placeholder, tags, setTags }: any) => {
    const [input, setInput] = useState('');
    const handleKeyDown = (e: React.KeyboardEvent) => {
        if ((e.key === 'Enter' || e.key === ',') && input.trim()) {
            e.preventDefault(); e.stopPropagation();
            if (!tags.includes(input.trim())) setTags([...tags, input.trim()]);
            setInput('');
        }
    };

    return (
        <div className="w-full">
            <div className="flex flex-wrap gap-2 mb-3">
                {tags.map((tag: string, idx: number) => (
                    <motion.span key={idx} initial={{ scale: 0 }} animate={{ scale: 1 }} className="inline-flex items-center gap-1 px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                        {tag}<button onClick={() => setTags(tags.filter((t: string) => t !== tag))} className="hover:text-blue-900"><X size={14} /></button>
                    </motion.span>
                ))}
            </div>
            <input type="text" value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={handleKeyDown} placeholder={placeholder} className="w-full bg-transparent border-b-2 border-slate-200 py-3 text-2xl md:text-3xl text-slate-700 focus:outline-none focus:border-blue-500 transition-colors placeholder:text-slate-300" autoFocus />
        </div>
    );
};

export default TagInput