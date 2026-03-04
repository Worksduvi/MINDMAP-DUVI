
import React, { useState, useMemo } from 'react';
import { BarChart3, Tag, Lightbulb, Search } from 'lucide-react';
import { AppLanguage } from '../types';
import { TRANSLATIONS } from '../constants';

interface SEOTabProps {
  language: AppLanguage;
}

const SEOTab: React.FC<SEOTabProps> = ({ language }) => {
  const [content, setContent] = useState('');
  const t = TRANSLATIONS[language] || TRANSLATIONS['es'];

  const stats = useMemo(() => {
    if (!content.trim()) return null;
    
    const words = content.toLowerCase().match(/\b\w+\b/g) || [];
    const wordCount = words.length;
    
    const freqMap: Record<string, number> = {};
    words.forEach(w => {
      if (w.length > 3) freqMap[w] = (freqMap[w] || 0) + 1;
    });

    const density = Object.entries(freqMap)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5);

    const suggestions = [
      'Incrustar anuncio después del párrafo 2 para máximo CTR.',
      'Añadir más palabras clave transaccionales para aumentar el CPC.',
      'Considerar un encabezado H2 con la palabra clave principal.',
      'La estructura actual es ideal para un anuncio de tipo "Display".'
    ];

    return { wordCount, density, suggestions };
  }, [content]);

  return (
    <div className="flex flex-col h-full gap-4 p-4">
      <div className="flex-1 flex flex-col gap-2">
        <label className="text-xs font-bold text-slate-500 uppercase flex items-center gap-2">
          <Search size={14} /> Análisis de Artículo
        </label>
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder={t.placeholderSEO}
          className="flex-1 bg-slate-900 border border-slate-700 rounded-xl p-4 text-sm text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 resize-none font-mono"
        />
      </div>

      {stats ? (
        <div className="grid gap-4 animate-in fade-in slide-in-from-bottom-2">
          <div className="bg-slate-900 border border-slate-700 p-4 rounded-xl">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-medium text-slate-400">{t.wordCount}</span>
              <span className="text-xl font-bold text-indigo-400">{stats.wordCount}</span>
            </div>
            
            <div className="space-y-3">
              <div className="text-xs font-bold text-slate-500 uppercase flex items-center gap-2">
                <Tag size={12} /> {t.keywordDensity}
              </div>
              <div className="grid gap-2">
                {stats.density.map(([word, count]) => (
                  <div key={word} className="flex items-center gap-3">
                    <span className="text-xs text-slate-300 w-20 truncate">{word}</span>
                    <div className="flex-1 h-2 bg-slate-800 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-indigo-500 rounded-full" 
                        style={{ width: `${(count / stats.wordCount) * 100 * 5}%` }}
                      />
                    </div>
                    <span className="text-[10px] text-slate-500">{count}x</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-emerald-600/10 border border-emerald-500/20 p-4 rounded-xl">
            <div className="text-xs font-bold text-emerald-500 uppercase flex items-center gap-2 mb-3">
              <Lightbulb size={12} /> {t.adSuggestions}
            </div>
            <ul className="space-y-2">
              {stats.suggestions.map((s, i) => (
                <li key={i} className="text-xs text-emerald-200/80 leading-relaxed">• {s}</li>
              ))}
            </ul>
          </div>
        </div>
      ) : (
        <div className="h-40 flex flex-col items-center justify-center text-slate-600 border border-dashed border-slate-700 rounded-xl">
          <BarChart3 size={32} strokeWidth={1} className="mb-2" />
          <p className="text-xs">{t.analyzing}</p>
        </div>
      )}
    </div>
  );
};

export default SEOTab;
