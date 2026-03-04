
import React, { useState } from 'react';
// Fix: added missing Layout to imports
import { Bot, Send, Sparkles, Wand2, ArrowRight, Layout } from 'lucide-react';
import { AppLanguage } from '../types';
import { TRANSLATIONS, LANGUAGES } from '../constants';
import { geminiService } from '../services/geminiService';

interface EditorProProps {
  language: AppLanguage;
  currentCode: string;
  onGenerate: (code: string) => void;
}

const EditorPro: React.FC<EditorProProps> = ({ language, currentCode, onGenerate }) => {
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const t = TRANSLATIONS[language] || TRANSLATIONS['es'];

  const handleGenerate = async () => {
    if (!input.trim() || isLoading) return;
    setIsLoading(true);
    try {
      const langLabel = LANGUAGES[language].label;
      const result = await geminiService.processRequest(input, currentCode, langLabel);
      onGenerate(result);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="absolute inset-0 bg-[#020617] flex flex-col items-center justify-center p-10 lg:p-20">
      <div className="w-full max-w-4xl space-y-12">
        <div className="flex flex-col items-center gap-8 mb-12">
           <div className="w-24 h-24 bg-indigo-600 rounded-[2.5rem] flex items-center justify-center text-white shadow-2xl shadow-indigo-600/20 animate-pulse">
             <Bot size={48}/>
           </div>
           <div className="text-center space-y-3">
             <h2 className="text-5xl font-black text-white italic tracking-tighter uppercase">Editgen <span className="text-indigo-500">Pro</span></h2>
             <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.4em]">Advanced AI Concept Architecture</p>
           </div>
        </div>

        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-[3rem] blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
          <div className="relative bg-slate-900/80 border border-white/5 rounded-[2.5rem] p-10 space-y-8 backdrop-blur-3xl shadow-2xl">
            <textarea 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Describe tu idea, proceso o estructura compleja... Editgen creará el mapa mental perfecto."
              className="w-full bg-transparent border-none text-xl text-white placeholder:text-slate-600 focus:ring-0 resize-none h-40 font-medium leading-relaxed custom-scrollbar"
            />
            
            <div className="flex items-center justify-between border-t border-white/5 pt-8">
               <div className="flex items-center gap-2">
                 <Sparkles size={16} className="text-indigo-400"/>
                 <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">IA Active • High Precision Mode</span>
               </div>
               <button 
                 onClick={handleGenerate}
                 disabled={isLoading}
                 className="px-10 py-5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-3xl font-black uppercase text-xs flex items-center gap-4 transition-all shadow-xl active:scale-95 disabled:opacity-50"
               >
                 {isLoading ? 'Arquitectando...' : 'Generar Mapa Mental'} <Wand2 size={20}/>
               </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6 mt-12">
           <div className="p-8 bg-white/5 border border-white/5 rounded-[2.5rem] flex items-center gap-6 group hover:bg-white/10 transition-all cursor-pointer">
              <div className="w-12 h-12 bg-slate-800 rounded-2xl flex items-center justify-center text-slate-400"><Sparkles size={24}/></div>
              <p className="text-[10px] font-bold text-slate-500 uppercase leading-relaxed tracking-wider">¿No sabes qué crear?<br/><span className="text-indigo-400">Ver sugerencias de Editgen</span></p>
           </div>
           <div className="p-8 bg-white/5 border border-white/5 rounded-[2.5rem] flex items-center gap-6 group hover:bg-white/10 transition-all cursor-pointer">
              <div className="w-12 h-12 bg-slate-800 rounded-2xl flex items-center justify-center text-slate-400"><Layout size={24}/></div>
              <p className="text-[10px] font-bold text-slate-500 uppercase leading-relaxed tracking-wider">Usar Estructura<br/><span className="text-indigo-400">Desde mi Biblioteca</span></p>
           </div>
        </div>
      </div>
    </div>
  );
};

export default EditorPro;
