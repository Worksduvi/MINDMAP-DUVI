
import React, { useState, useRef, useEffect } from 'react';
import { Mic, Send, Bot, User, Loader2, Sparkles, Copy, CheckCircle } from 'lucide-react';
import { AppLanguage, ChatMessage } from '../types';
import { TRANSLATIONS, LANGUAGES } from '../constants';
import { speechService } from '../services/speechService';
import { geminiService } from '../services/geminiService';

interface AmpelierTabProps {
  language: AppLanguage;
  currentCode: string;
  onUpdateCode: (code: string) => void;
}

const AmpelierTab: React.FC<AmpelierTabProps> = ({ language, currentCode, onUpdateCode }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const t = TRANSLATIONS[language] || TRANSLATIONS['es'];

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async (text: string) => {
    if (!text.trim() || isLoading) return;

    const userMsg: ChatMessage = { role: 'user', content: text, timestamp: new Date() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const langLabel = LANGUAGES[language].label;
      const result = await geminiService.processRequest(text, currentCode, langLabel);
      
      if (result.includes("mindmap") || result.includes("graph")) {
        onUpdateCode(result);
        setMessages(prev => [...prev, { 
          role: 'assistant', 
          content: language === 'es' ? 'Diagrama actualizado.' : 'Diagram updated.', 
          timestamp: new Date(),
          metadata: { mermaidCode: result }
        } as any]);
      } else {
        setMessages(prev => [...prev, { 
          role: 'assistant', 
          content: result, 
          timestamp: new Date() 
        }]);
      }
    } catch (err) {
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: 'Error!', 
        timestamp: new Date() 
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const toggleMic = () => {
    if (isListening) {
      speechService.stopListening();
      setIsListening(false);
    } else {
      setIsListening(true);
      speechService.startListening(
        language,
        (text) => {
          setIsListening(false);
          handleSend(text);
        },
        (err) => {
          setIsListening(false);
        }
      );
    }
  };

  return (
    <div className="flex flex-col h-full bg-slate-900 overflow-hidden relative border-t border-slate-800 lg:border-t-0">
      {isListening && (
        <div className="absolute inset-0 z-50 bg-indigo-900/90 backdrop-blur-md flex flex-col items-center justify-center text-white">
          <p className="text-xl font-black tracking-widest animate-pulse uppercase">{t.listening}</p>
          <button onClick={toggleMic} className="mt-8 px-8 py-3 bg-white text-indigo-900 rounded-full font-black">STOP</button>
        </div>
      )}

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center text-slate-500 text-center px-4 space-y-6">
            <Bot size={40} className="text-indigo-400" />
            <p className="text-sm">{t.welcome}</p>
          </div>
        )}
        {messages.map((m, i) => (
          <div key={i} className={`flex flex-col gap-2 ${m.role === 'user' ? 'items-end' : 'items-start'}`}>
            <div className={`rounded-2xl px-4 py-3 text-sm leading-relaxed ${
              m.role === 'user' ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-200'
            }`}>
              {m.content}
            </div>
          </div>
        ))}
      </div>

      <div className="p-4 bg-slate-900/50">
        <div className="flex gap-2">
          <button onClick={toggleMic} className="p-4 bg-indigo-600 rounded-2xl text-white"><Mic size={20}/></button>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend(input)}
            placeholder={t.placeholderChat}
            className="flex-1 bg-slate-800 border border-slate-700 rounded-2xl px-4 text-white"
          />
        </div>
      </div>
    </div>
  );
};

export default AmpelierTab;
