
import React from 'react';
import { X, Linkedin, Coffee, Download, ShieldCheck } from 'lucide-react';

interface CreditsModalProps {
  onClose: () => void;
  onExport: () => void;
}

const CreditsModal: React.FC<CreditsModalProps> = ({ onClose, onExport }) => {
  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm" 
        onClick={onClose} 
      />
      <div className="relative w-full max-w-md bg-slate-900 border border-slate-700 rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
        <div className="h-24 bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center relative">
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-white/50 hover:text-white transition-colors"
          >
            <X size={20} />
          </button>
          <h2 className="text-2xl font-bold text-white tracking-tight text-center px-4 italic uppercase">MindMap AI Studio</h2>
        </div>

        <div className="p-8 space-y-6 text-center">
          <div className="space-y-3">
            <p className="text-slate-500 text-sm font-semibold uppercase tracking-widest">Desarrollado por</p>
            <div className="flex flex-col items-center justify-center gap-2">
              <a 
                href="https://www.linkedin.com/in/jaime-andrés-dueñas-vicuña" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-lg sm:text-xl font-bold text-white hover:text-sky-400 transition-all duration-300 group"
              >
                Jaime Andrés Dueñas Vicuña
                <Linkedin size={20} className="text-sky-400 group-hover:scale-110 transition-transform" />
              </a>
            </div>
          </div>

          <div className="flex justify-center">
            <div className="flex items-center gap-2 px-4 py-2 bg-slate-800/50 border border-slate-700 rounded-full">
              <ShieldCheck size={18} className="text-emerald-400" />
              <span className="text-sm font-bold text-slate-200">Potenciado con Gemini 3</span>
            </div>
          </div>

          <div className="space-y-4 pt-4 border-t border-white/5">
            <p className="text-slate-400 text-sm italic">"Si esta herramienta te ayuda, invítame a un café."</p>
            <a 
              href="https://www.paypal.com/paypalme/proyectosduvi" 
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 w-full py-4 bg-[#FFC439] hover:bg-[#F2BA36] text-[#003087] font-black rounded-2xl transition-all shadow-xl active:scale-95"
            >
              <Coffee size={24} />
              DONAR VÍA PAYPAL
            </a>
          </div>

          <div className="space-y-4">
            <button 
              onClick={onExport}
              className="flex items-center justify-center gap-2 w-full py-3 bg-slate-800 hover:bg-slate-700 text-slate-300 text-sm font-semibold rounded-2xl border border-slate-700 transition-colors"
            >
              <Download size={18} />
              Founder Pack JSON
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreditsModal;
