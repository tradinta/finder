'use client';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Heart, MapPin, ShieldCheck, Star, User, ArrowUpRight, Clock, Flame } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import type { Listing } from '@/lib/types';
import { Badge } from './badge';

const findImage = (id: string) => PlaceHolderImages.find(img => img.id === id);

export function ListingCard({ listing }: { listing: Listing }) {
  const placeholder = findImage(listing.image);
  const imageUrl = placeholder?.imageUrl || `https://picsum.photos/seed/${listing.id}/800/600`;
  const imageHint = placeholder?.imageHint || "apartment interior";
  
  return (
    <motion.div 
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ y: -8 }}
      className="group relative bg-white rounded-[2rem] overflow-hidden border border-slate-100 shadow-sm hover:shadow-2xl hover:shadow-indigo-100/50 transition-all duration-500"
    >
      <div className="relative h-48 overflow-hidden m-2 rounded-[1.5rem]">
        <Image 
          src={imageUrl} 
          alt={listing.title}
          fill
          data-ai-hint={imageHint}
          className="object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {listing.isVerified && (
            <Badge variant="success" icon={ShieldCheck}>Verified</Badge>
          )}
          {listing.isPopular && (
            <Badge variant="warning" icon={Flame}>Hot Choice</Badge>
          )}
        </div>
        <button className="absolute top-3 right-3 w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-rose-500 hover:text-white transition-all shadow-lg">
          <Heart size={18} fill="currentColor" className="text-white/80 group-hover:text-white" />
        </button>
        <div className="absolute bottom-3 left-3 right-3">
           <div className="bg-white/95 backdrop-blur shadow-sm px-4 py-2 rounded-2xl flex items-center justify-between">
              <span className="text-xs font-black text-indigo-600">KES {listing.price.toLocaleString()}</span>
              <span className="text-[10px] text-slate-400 font-medium">per month</span>
           </div>
        </div>
      </div>
      
      <div className="p-5 pt-2">
        <div className="flex items-center gap-1 mb-1">
          <Star size={12} className="fill-amber-400 text-amber-400" />
          <span className="text-xs font-bold text-slate-700">{listing.rating}</span>
          <span className="text-xs text-slate-300">•</span>
          <span className="text-xs text-slate-400">{listing.type}</span>
        </div>
        
        <h3 className="font-bold text-slate-800 text-base leading-snug group-hover:text-indigo-600 transition-colors mb-3">
          {listing.title}
        </h3>
        
        <div className="flex items-center text-slate-500 text-[11px] font-medium mb-4">
          <MapPin size={12} className="mr-1 text-slate-300" />
          {listing.area}, {listing.county}
        </div>
  
        <div className="flex flex-wrap gap-1.5 mb-5">
          {listing.tags.slice(0, 2).map(tag => (
            <Badge key={tag} variant="outline">{tag}</Badge>
          ))}
        </div>
  
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
              <User size={14} />
            </div>
            <p className="text-[10px] font-bold text-slate-500 truncate max-w-[80px]">
              {listing.managedBy}
            </p>
          </div>
          
          {listing.vacant > 0 ? (
            <button className="flex-1 py-2.5 bg-indigo-600 text-white rounded-2xl text-xs font-black hover:bg-slate-900 transition-all flex items-center justify-center gap-2 shadow-lg shadow-indigo-100">
              <span>Book Now</span>
              <ArrowUpRight size={14} />
            </button>
          ) : (
            <button className="flex-1 py-2.5 bg-slate-100 text-slate-500 rounded-2xl text-xs font-black hover:bg-slate-200 transition-all flex items-center justify-center gap-2">
              <span>Inquire</span>
              <Clock size={14} />
            </button>
          )}
        </div>
      </div>
  
      <div className={`absolute bottom-0 left-0 right-0 h-1 ${listing.vacant > 0 ? 'bg-emerald-400' : 'bg-orange-400'}`} />
    </motion.div>
  );
}
