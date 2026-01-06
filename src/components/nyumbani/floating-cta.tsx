'use client';

import { motion } from 'framer-motion';
import { Map as MapIcon, GraduationCap } from 'lucide-react';

export default function FloatingCta() {
  return (
    <motion.div 
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.5, type: 'spring', stiffness: 100 }}
      className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 p-2 bg-slate-900/90 backdrop-blur-xl border border-slate-700 rounded-[2.5rem] shadow-2xl"
    >
      <button className="flex items-center gap-2 px-6 py-3 text-white text-xs font-black hover:bg-white/10 rounded-full transition-all">
        <MapIcon size={16} />
        <span>Map Mode</span>
      </button>
      <div className="w-[1px] h-6 bg-slate-700" />
      <button className="flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white text-xs font-black rounded-full hover:bg-indigo-500 transition-all shadow-xl shadow-indigo-500/20">
        <GraduationCap size={16} />
        <span>Student Perks</span>
      </button>
    </motion.div>
  );
}
