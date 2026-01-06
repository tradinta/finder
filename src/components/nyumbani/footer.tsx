import { Home } from 'lucide-react';

const FooterLink = ({ children }: { children: React.ReactNode }) => (
  <li>
    <a className="text-xs font-bold text-slate-400 hover:text-indigo-600 cursor-pointer transition-colors">
      {children}
    </a>
  </li>
);

export default function Footer() {
  const sections = {
    Explore: ['Nairobi Rentals', 'Kiambu Bedsitters', 'Mombasa Houses', 'Student Spots'],
    Company: ['About Us', 'Safety Guide', 'Careers', 'Help Center'],
    Legal: ['Privacy Policy', 'Terms of Use', 'Cookie Settings'],
  };

  return (
    <footer className="bg-white border-t border-slate-100 pt-20 pb-10 px-6 mt-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white">
                <Home size={20} />
              </div>
              <span className="font-headline text-lg font-black tracking-tighter text-slate-900">NYUMBANI</span>
            </div>
            <p className="text-slate-500 text-xs font-medium leading-relaxed max-w-xs">
              Making home-finding human again. Built for the modern Kenyan starter. No hidden fees, just real units.
            </p>
          </div>
          {Object.entries(sections).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-black text-slate-900 text-[10px] uppercase tracking-widest mb-6">{title}</h4>
              <ul className="space-y-4">
                {links.map(item => (
                  <FooterLink key={item}>{item}</FooterLink>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="flex flex-col md:flex-row items-center justify-between pt-10 border-t border-slate-50">
          <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest">© 2024 NYUMBANI KENYA • ALL RIGHTS RESERVED</p>
          <div className="flex gap-6 mt-4 md:mt-0">
             <span className="text-[10px] font-black text-indigo-400 cursor-pointer hover:underline underline-offset-4">MADE IN KENYA</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
