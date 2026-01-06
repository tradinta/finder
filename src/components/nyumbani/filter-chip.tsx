'use client';
import { cn } from '@/lib/utils';

interface FilterChipProps {
  label: string;
  active: boolean;
  onClick: () => void;
}

export function FilterChip({ label, active, onClick }: FilterChipProps) {
  return (
    <button
      onClick={onClick}
      className={cn('px-5 py-2.5 rounded-2xl text-xs font-black transition-all duration-300 whitespace-nowrap',
        active 
        ? "bg-indigo-600 text-white shadow-xl shadow-indigo-200 scale-105" 
        : "bg-white border border-slate-100 text-slate-500 hover:border-indigo-200 hover:bg-indigo-50/30"
      )}
    >
      {label}
    </button>
  );
}
