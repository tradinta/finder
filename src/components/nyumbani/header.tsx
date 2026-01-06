"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Home, Bell } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-[100] transition-all duration-500 px-6 py-4",
      isScrolled ? 'bg-white/70 backdrop-blur-2xl shadow-sm border-b border-slate-100' : 'bg-transparent'
    )}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-indigo-600 rounded-[1.25rem] flex items-center justify-center text-white shadow-2xl shadow-indigo-200 transform hover:rotate-6 transition-transform cursor-pointer">
            <Home size={24} strokeWidth={2.5} />
          </div>
          <div className="flex flex-col">
            <span className="font-headline text-lg font-black tracking-tighter bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent leading-none">
              NYUMBANI
            </span>
            <span className="text-[10px] font-black text-slate-400 tracking-[0.2em] uppercase">Rentals 254</span>
          </div>
        </div>

        <div className="hidden lg:flex items-center gap-2 bg-white/50 p-1.5 rounded-2xl border border-slate-100">
          {['Marketplace', 'Landlords', 'Safety'].map((item) => (
            <button key={item} className={`px-5 py-2 rounded-xl text-xs font-black transition-all ${item === 'Marketplace' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100' : 'text-slate-500 hover:bg-white'}`}>
              {item}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button className="relative w-11 h-11 bg-white border border-slate-100 rounded-2xl flex items-center justify-center text-slate-400 hover:text-indigo-600 hover:border-indigo-100 transition-all shadow-sm">
            <Bell size={18} />
            <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-rose-500 rounded-full border-2 border-white" />
          </button>
          <div className="h-11 w-11 rounded-2xl bg-indigo-50 border-2 border-white shadow-md overflow-hidden hover:scale-105 transition-transform cursor-pointer">
            <Image src="https://api.dicebear.com/7.x/big-smile/svg?seed=Felix" alt="avatar" width={44} height={44} />
          </div>
        </div>
      </div>
    </nav>
  );
}
