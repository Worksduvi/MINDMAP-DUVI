
import React from 'react';
import { Layout, Settings, Globe, LayoutGrid } from 'lucide-react';
import { AppLanguage, AppView } from '../types';
import { LANGUAGES } from '../constants';
import DynamicLogo from './DynamicLogo';

interface NavbarProps {
  language: AppLanguage;
  setLanguage: (lang: AppLanguage) => void;
  onToggleDashboard: () => void;
  onOpenSettings: () => void;
  currentView: AppView;
}

const Navbar: React.FC<NavbarProps> = ({ 
  language, setLanguage, onToggleDashboard, onOpenSettings, currentView 
}) => {
  return (
    <nav className="h-20 border-b border-white/5 bg-black/40 backdrop-blur-2xl flex items-center justify-between px-8 z-50">
      <div className="flex items-center gap-8">
        <div onClick={onToggleDashboard} className="cursor-pointer active:scale-95 transition-transform">
          <DynamicLogo />
        </div>
      </div>

      <div className="flex items-center gap-3">
        {/* Idiomas */}
        <div className="relative group">
          <button className="p-3.5 bg-white/5 border border-white/10 rounded-2xl text-slate-400 hover:text-indigo-400 transition-all">
            <Globe size={22} />
          </button>
          <div className="absolute right-0 top-full mt-3 w-48 bg-slate-900 border border-white/10 rounded-2xl shadow-2xl p-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-[100] transform translate-y-2 group-hover:translate-y-0 duration-200">
            {(Object.keys(LANGUAGES) as AppLanguage[]).map(lang => (
              <button 
                key={lang} 
                onClick={() => setLanguage(lang as AppLanguage)} 
                className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${language === lang ? 'bg-indigo-600 text-white' : 'text-slate-500 hover:bg-slate-800'}`}
              >
                <span className="text-base">{LANGUAGES[lang as AppLanguage].flag}</span> {LANGUAGES[lang as AppLanguage].name}
              </button>
            ))}
          </div>
        </div>

        <button onClick={onOpenSettings} className="p-3.5 bg-white/5 border border-white/10 rounded-2xl text-slate-400 hover:text-indigo-400 transition-all shadow-inner">
          <Settings size={22} />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
