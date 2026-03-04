
import React, { useState, useRef, useEffect } from 'react';
import { 
  Bot, X, Send, Mic, Headphones, Play, Pause, RefreshCw, GripVertical, Volume2
} from 'lucide-react';
import { AppLanguage, ChatMessage } from '../types';
import { LANGUAGES } from '../constants';
import { geminiService } from '../services/geminiService';
import { speechService } from '../services/speechService';

interface AmpelierChatFloatingProps {
  language: AppLanguage;
  currentCode: string;
  onUpdateCode: (code: string) => void;
  isOpen: boolean;
  onToggle: () => void;
}

const AmpelierChatFloating: React.FC<AmpelierChatFloatingProps> = ({ 
  language, currentCode, onUpdateCode, isOpen, onToggle 
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isLiveAudioMode, setIsLiveAudioMode] = useState(false);
  const [isProactiveEnabled, setIsProactiveEnabled] = useState(false);
  const [showModelPopup, setShowModelPopup] = useState(false);
  const [yPos, setYPos] = useState(() => window.innerHeight * 0.6);
  const dragRef = useRef({ isDragging: false, startY: 0, startYPos: 0 });
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isSpeaking, setIsSpeaking] = useState(false);
  
  const [dailyQuota, setDailyQuota] = useState(() => {
    const today = new Date().toDateString();
    const lastDate = localStorage.getItem('ampelier_quota_date');
    if (lastDate !== today) {
      localStorage.setItem('ampelier_quota_date', today);
      localStorage.setItem('ampelier_daily_quota', '5');
      return 5;
    }
    return parseInt(localStorage.getItem('ampelier_daily_quota') || '5');
  });

  const stopSpeaking = () => { 
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  };

  const speak = (text: string) => {
    if (!window.speechSynthesis) return;
    stopSpeaking();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = language === 'es' ? 'es-ES' : 'en-US';
    utterance.pitch = 1.05;
    utterance.rate = 1.1;
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    window.speechSynthesis.speak(utterance);
  };

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      const greet = language === 'es' ? "¡Hola! Soy Ampelier. ¿En qué quieres trabajar hoy?" : "Hello! I am Ampelier. What would you like to work on today?";
      speak(greet);
      setMessages([{ role: 'assistant', content: greet, timestamp: new Date() }]);
    }
  }, [isOpen]);

  useEffect(() => {
    const handleMouseUp = () => { dragRef.current.isDragging = false; };
    const handleMouseMove = (e: MouseEvent) => {
      if (dragRef.current.isDragging) {
        const delta = e.clientY - dragRef.current.startY;
        setYPos(Math.max(100, Math.min(window.innerHeight - 100, dragRef.current.startYPos + delta)));
      }
    };
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, []);

  const handleSend = async (text: string) => {
    if (!text.trim() || isLoading) return;
    stopSpeaking(); // Interrumpir voz de la IA al recibir nuevo input
    setIsLoading(true);
    setMessages(prev => [...prev, { role: 'user', content: text, timestamp: new Date() }]);
    setInput('');
    try {
      const result = await geminiService.processRequest(text, currentCode, LANGUAGES[language].label);
      if (result.includes('mindmap') || result.includes('graph')) {
        onUpdateCode(result);
        const ack = language === 'es' ? 'Mapa mental actualizado.' : 'Mindmap updated.';
        setMessages(prev => [...prev, { role: 'assistant', content: ack, timestamp: new Date() }]);
        speak(ack);
      } else {
        setMessages(prev => [...prev, { role: 'assistant', content: result, timestamp: new Date() }]);
        speak(result);
      }
    } catch (err: any) {
       if (err?.status === 429) setShowModelPopup(true);
    } finally { setIsLoading(false); }
  };

  const toggleProactive = () => {
    if (dailyQuota <= 0) {
      alert(language === 'es' ? 'Has agotado las 5 sugerencias de hoy.' : 'Daily suggestions limit reached (5).');
      return;
    }
    setIsProactiveEnabled(!isProactiveEnabled);
    if (!isProactiveEnabled) {
      const newQuota = dailyQuota - 1;
      setDailyQuota(newQuota);
      localStorage.setItem('ampelier_daily_quota', newQuota.toString());
      handleSend(language === 'es' ? "Analiza mi mapa y dame una sugerencia proactiva." : "Analyze my map and give me a proactive suggestion.");
    }
  };

  const toggleVoiceMode = () => {
    if (isLiveAudioMode) {
      speechService.stopListening();
      setIsLiveAudioMode(false);
    } else {
      stopSpeaking();
      setIsLiveAudioMode(true);
      speechService.startListening(
        language,
        (text) => handleSend(text),
        (err) => { console.error(err); setIsLiveAudioMode(false); }
      );
    }
  };

  return (
    <>
      {showModelPopup && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center p-6 bg-slate-950/80 backdrop-blur-md">
           <div className="bg-slate-900 border border-indigo-500/50 p-10 rounded-[3rem] shadow-2xl max-w-md w-full text-center space-y-6">
              <RefreshCw size={40} className="text-amber-500 animate-spin mx-auto" />
              <h3 className="text-xl font-black text-white uppercase italic">Capacidad Máxima</h3>
              <p className="text-xs text-slate-400 font-bold leading-relaxed">¿Deseas activar el modelo Lite para seguir trabajando ahora?</p>
              <button onClick={() => { sessionStorage.setItem('ampelier_active_model', 'gemini-flash-lite-latest'); setShowModelPopup(false); }} className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-black uppercase text-[9px] tracking-widest shadow-xl">Activar Gemini Lite</button>
              <button onClick={() => setShowModelPopup(false)} className="text-[9px] font-black text-slate-500 uppercase pt-2">Cerrar</button>
           </div>
        </div>
      )}

      {!isOpen && (
        <div className="fixed right-6 z-[250] flex items-center gap-2" style={{ top: yPos }}>
          <div 
            onMouseDown={(e) => { dragRef.current.isDragging = true; dragRef.current.startY = e.clientY; dragRef.current.startYPos = yPos; }} 
            className="p-1.5 bg-slate-800/90 rounded-full cursor-ns-resize opacity-50 hover:opacity-100 transition-opacity text-slate-400 shadow-xl"
          >
            <GripVertical size={16} />
          </div>
          <button 
            onClick={onToggle} 
            className="w-16 h-16 bg-indigo-600 rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 border-4 border-white/10 hover:scale-110 group"
          >
            <Bot size={32} className="text-white group-hover:rotate-12 transition-transform" />
            <div className="absolute -top-1 -right-1 w-5 h-5 bg-emerald-500 border-2 border-white rounded-full animate-pulse" />
          </button>
        </div>
      )}

      {isOpen && (
        <div className="fixed right-6 w-[420px] h-[650px] bg-slate-900/95 backdrop-blur-3xl border border-white/10 rounded-[3rem] shadow-2xl z-[260] flex flex-col overflow-hidden animate-in slide-in-from-right-10" style={{ top: yPos, transform: 'translateY(-50%)' }}>
          <div className="p-6 bg-indigo-600 flex items-center justify-between shadow-lg">
            <div className="flex items-center gap-3">
              <Bot size={24} className="text-white"/>
              <div>
                <h3 className="text-xs font-black text-white uppercase tracking-widest leading-none">Ampelier Agent</h3>
                <span className="text-[8px] font-bold text-indigo-200 uppercase tracking-widest">Active Studio Session</span>
              </div>
            </div>
            <button onClick={onToggle} className="p-2 text-white/50 hover:text-white transition-colors"><X size={20}/></button>
          </div>
          
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] px-4 py-3 rounded-2xl text-xs font-medium shadow-sm ${m.role === 'user' ? 'bg-indigo-600 text-white rounded-tr-none' : 'bg-slate-800 text-slate-100 border border-white/5 rounded-tl-none'}`}>
                  {m.content}
                </div>
              </div>
            ))}
            {isLoading && <div className="text-[9px] font-black text-indigo-400 animate-pulse uppercase">Ampelier está procesando...</div>}
          </div>

          <div className="p-6 bg-black/20 border-t border-white/5">
            <div className="flex gap-2 mb-4">
              <button 
                onClick={toggleProactive} 
                className={`flex-1 py-3 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all ${isProactiveEnabled ? 'bg-indigo-600 text-white shadow-lg' : 'bg-slate-800 text-slate-500 hover:text-slate-300'}`}
              >
                {isProactiveEnabled ? <Pause size={12} className="inline mr-2"/> : <Play size={12} className="inline mr-2"/>} 
                {isProactiveEnabled ? 'Modo Iniciativa ON' : `Sugerencia IA (${dailyQuota}/5)`}
              </button>
              <button 
                onClick={toggleVoiceMode} 
                className={`p-3 rounded-xl border border-white/5 ${isLiveAudioMode ? 'bg-red-500 text-white shadow-lg' : 'bg-slate-800 text-slate-400 hover:text-white'}`}
              >
                <Mic size={18}/>
              </button>
              {isSpeaking && (
                <button onClick={stopSpeaking} className="p-3 bg-indigo-500/20 text-indigo-400 rounded-xl animate-pulse">
                  <Volume2 size={18} />
                </button>
              )}
            </div>
            <div className="flex gap-2">
              <input value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && handleSend(input)} className="flex-1 bg-white/5 border border-white/5 rounded-xl px-4 py-3 text-xs text-white outline-none focus:ring-1 focus:ring-indigo-500/50" placeholder="Pregunta a Ampelier..." />
              <button onClick={() => handleSend(input)} className="p-3 bg-indigo-600 text-white rounded-xl hover:brightness-110 active:scale-95 shadow-lg">
                <Send size={18}/>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AmpelierChatFloating;
