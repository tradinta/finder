'use client';

import React, { useState, useMemo, useEffect } from 'react';
import { 
  Search, 
  Filter, 
  ChevronDown, 
  LayoutGrid,
  Map as MapIcon,
  Sparkles,
  CheckCircle2,
  ShieldCheck,
  Navigation,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { HOUSE_TYPES, COUNTIES, MOCK_LISTINGS } from '@/lib/data';
import { ListingCard } from '@/components/nyumbani/listing-card';
import { FilterChip } from '@/components/nyumbani/filter-chip';
import { Badge } from '@/components/nyumbani/badge';
import Header from '@/components/nyumbani/header';
import Footer from '@/components/nyumbani/footer';
import FloatingCta from '@/components/nyumbani/floating-cta';

export default function NyumbaniFinderPage() {
  const [filterType, setFilterType] = useState('All Types');
  const [filterCounty, setFilterCounty] = useState('All Counties');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState('grid'); // grid or map

  const filteredListings = useMemo(() => {
    return MOCK_LISTINGS.filter(item => {
      const matchesType = filterType === 'All Types' || item.type === filterType;
      const matchesCounty = filterCounty === 'All Counties' || item.county === filterCounty;
      const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           item.area.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesType && matchesCounty && matchesSearch;
    });
  }, [filterType, filterCounty, searchQuery]);
  
  const clearAllFilters = () => {
    setFilterType('All Types');
    setFilterCounty('All Counties');
    setSearchQuery('');
  }

  return (
    <div className="min-h-screen bg-[#FDFEFE] text-slate-900 overflow-x-hidden">
      <div className="fixed top-[-10%] right-[-10%] w-[500px] h-[500px] bg-indigo-100/40 rounded-full blur-[120px] pointer-events-none z-0" />
      <div className="fixed bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-emerald-50/40 rounded-full blur-[100px] pointer-events-none z-0" />

      <Header />

      <header className="relative pt-32 pb-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col items-center">
          <motion.div 
            initial={{ opacity: 0, y: 10 }} 
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-2 px-4 py-1.5 bg-indigo-50 text-indigo-600 rounded-full mb-8 shadow-sm border border-indigo-100"
          >
            <Sparkles size={14} />
            <span className="text-[10px] font-black uppercase tracking-widest">Kenya's Most Trusted Finder</span>
          </motion.div>

          <h1 className="font-headline text-4xl md:text-7xl font-black text-slate-900 text-center tracking-tight leading-[0.9] mb-8">
            The spot you'll <br />
            <span className="text-indigo-600 italic">actually</span> love.
          </h1>

          <div className="w-full max-w-2xl bg-white p-2.5 rounded-[2.5rem] shadow-2xl shadow-indigo-100 border border-indigo-50 flex flex-col md:flex-row items-center gap-2">
            <div className="flex-1 flex items-center pl-4 w-full">
              <Search className="text-indigo-400 mr-3 shrink-0" size={20} />
              <input 
                type="text" 
                placeholder="Where to? (e.g. Juja, Ruaka, Madaraka...)" 
                className="w-full py-3 bg-transparent outline-none text-slate-700 placeholder:text-slate-300 font-bold text-sm"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <button className="w-full md:w-auto px-10 py-3.5 bg-slate-900 text-white rounded-[2rem] font-black text-sm hover:bg-indigo-600 transition-all flex items-center justify-center gap-2 shadow-lg active:scale-95">
              <span>Find Home</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 pb-24 relative z-10">
        <div className="flex flex-col lg:flex-row gap-10">
          
          <aside className="hidden lg:block w-72 shrink-0">
            <div className="sticky top-28 space-y-8 bg-white/40 backdrop-blur-md p-8 rounded-[3rem] border border-white shadow-xl shadow-slate-100/50">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-black text-slate-800 text-sm flex items-center gap-2">
                    <Filter size={16} className="text-indigo-500" />
                    Refine
                  </h3>
                  <button 
                    onClick={clearAllFilters}
                    className="text-[10px] font-black text-indigo-600 uppercase tracking-wider"
                  >
                    Clear All
                  </button>
                </div>

                <div className="space-y-4 mb-8">
                  <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest">Property Type</p>
                  <div className="grid grid-cols-1 gap-2">
                    {HOUSE_TYPES.map(type => (
                      <button
                        key={type}
                        onClick={() => setFilterType(type)}
                        className={cn('flex items-center justify-between px-4 py-3 rounded-2xl text-[11px] font-black transition-all',
                          filterType === type 
                          ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100' 
                          : 'bg-white border border-slate-50 text-slate-600 hover:bg-indigo-50/50'
                        )}
                      >
                        {type}
                        {filterType === type && <CheckCircle2 size={14} />}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest">Select County</p>
                  <div className="flex flex-wrap gap-2">
                    {COUNTIES.map(county => (
                      <button
                        key={county}
                        onClick={() => setFilterCounty(county)}
                        className={cn('px-4 py-2 rounded-xl text-[10px] font-black border transition-all',
                          filterCounty === county 
                          ? 'bg-slate-900 border-slate-900 text-white shadow-md' 
                          : 'bg-white border-slate-100 text-slate-500'
                        )}
                      >
                        {county}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-5 bg-gradient-to-br from-indigo-600 to-violet-600 rounded-[2rem] text-white shadow-xl shadow-indigo-100">
                <div className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center mb-4">
                  <ShieldCheck size={20} />
                </div>
                <h4 className="font-black text-sm mb-2">Verified Only?</h4>
                <p className="text-[10px] leading-relaxed text-indigo-100 font-medium opacity-80 mb-4">
                  Enable "Verified Match" to see homes physically visited by our agents.
                </p>
                <div className="h-10 w-full bg-white/20 rounded-xl flex items-center px-4 justify-between cursor-pointer">
                  <span className="text-[10px] font-black">Enable Mode</span>
                  <div className="w-8 h-4 bg-white/40 rounded-full relative">
                    <div className="absolute left-1 top-1 w-2 h-2 bg-white rounded-full" />
                  </div>
                </div>
              </div>
            </div>
          </aside>

          <div className="flex-1">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
              <div>
                <h2 className="text-2xl font-black text-slate-800 tracking-tight flex items-center gap-3">
                  Marketplace 
                  <Badge variant="primary" icon={Navigation}>Nairobi Hub</Badge>
                </h2>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-[0.1em] mt-1">
                  Showing {filteredListings.length} results near you
                </p>
              </div>

              <div className="flex items-center gap-2">
                <div className="bg-slate-100/50 p-1 rounded-2xl flex border border-slate-100">
                  <button 
                    onClick={() => setViewMode('grid')}
                    className={cn('p-2.5 rounded-xl transition-all', viewMode === 'grid' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-400')}
                  >
                    <LayoutGrid size={18} />
                  </button>
                  <button 
                    onClick={() => setViewMode('map')}
                    className={cn('p-2.5 rounded-xl transition-all', viewMode === 'map' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-400')}
                  >
                    <MapIcon size={18} />
                  </button>
                </div>
                <button className="flex items-center gap-2 px-5 py-3 bg-white border border-slate-100 rounded-2xl text-xs font-black text-slate-600 hover:border-indigo-100 transition-all">
                  <span>Sort: Popular</span>
                  <ChevronDown size={14} />
                </button>
              </div>
            </div>

            <div className="flex lg:hidden overflow-x-auto pb-6 gap-3 no-scrollbar -mx-6 px-6">
              {HOUSE_TYPES.map(t => (
                <FilterChip key={t} label={t} active={filterType === t} onClick={() => setFilterType(t)} />
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
              <AnimatePresence>
                {filteredListings.length > 0 ? (
                  filteredListings.map(item => (
                    <ListingCard key={item.id} listing={item} />
                  ))
                ) : (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="col-span-full py-24 flex flex-col items-center text-center bg-white/40 backdrop-blur rounded-[4rem] border border-dashed border-slate-200"
                  >
                    <div className="w-20 h-20 bg-indigo-50 rounded-full flex items-center justify-center mb-6">
                      <Search size={40} className="text-indigo-200" />
                    </div>
                    <h3 className="text-xl font-black text-slate-800">Bado... no results here</h3>
                    <p className="text-sm text-slate-400 font-medium max-w-[280px] mt-2">
                      Try changing your search to 'All Types' or checking 'Kiambu County'.
                    </p>
                    <button 
                      onClick={clearAllFilters}
                      className="mt-8 px-8 py-3 bg-slate-900 text-white rounded-2xl font-black text-xs hover:bg-indigo-600 transition-all"
                    >
                      Reset Everything
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </main>

      <FloatingCta />
      <Footer />
    </div>
  );
}
