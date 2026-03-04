
import React, { useEffect, useRef, useState, useId } from 'react';
import mermaid from 'mermaid';
import { ZoomIn, ZoomOut, Maximize, AlertCircle, Loader2 } from 'lucide-react';

interface MermaidCanvasProps {
  code: string;
  theme: 'dark' | 'light';
}

const MermaidCanvas: React.FC<MermaidCanvasProps> = ({ code, theme }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const id = useId().replace(/:/g, '');
  const [zoom, setZoom] = useState(1);
  const [error, setError] = useState<string | null>(null);
  const [isRendering, setIsRendering] = useState(false);

  useEffect(() => {
    try {
      mermaid.initialize({
        startOnLoad: false,
        theme: theme === 'dark' ? 'dark' : 'default',
        securityLevel: 'loose',
        fontFamily: 'Inter',
        themeVariables: {
          fontSize: '13px',
          primaryColor: '#6366f1',
          nodeBorder: '#4f46e5',
          mainBkg: theme === 'dark' ? '#1e293b' : '#fff',
          textColor: theme === 'dark' ? '#f1f5f9' : '#1e293b',
          lineColor: '#6366f1'
        }
      });
    } catch (e) {
      console.error("Mermaid Core Init Failure", e);
    }
  }, [theme]);

  const sanitizeMermaidCode = (raw: string) => {
    let cleaned = raw.trim();
    const keywords = ['mindmap', 'graph', 'flowchart', 'sequenceDiagram', 'gantt', 'classDiagram', 'stateDiagram', 'erDiagram', 'journey', 'pie', 'quadrantChart'];
    let startIndex = -1;
    for (const kw of keywords) {
      const idx = cleaned.toLowerCase().indexOf(kw);
      if (idx !== -1 && (startIndex === -1 || idx < startIndex)) startIndex = idx;
    }
    if (startIndex !== -1) cleaned = cleaned.substring(startIndex);
    // Remove metadata and dangerous scripts
    return cleaned.replace(/%%\{.*?\}%%/g, '').trim();
  };

  useEffect(() => {
    let isMounted = true;
    const renderDiagram = async () => {
      if (!code.trim() || !containerRef.current) return;
      
      setIsRendering(true);
      try {
        setError(null);
        const sanitizedCode = sanitizeMermaidCode(code);
        
        // Clean container before render
        containerRef.current.innerHTML = '';
        
        const uniqueId = `mermaid-svg-${id}-${Math.floor(Math.random() * 100000)}`;
        const { svg } = await mermaid.render(uniqueId, sanitizedCode);
        
        if (isMounted && containerRef.current) {
          containerRef.current.innerHTML = svg;
          const svgEl = containerRef.current.querySelector('svg');
          if (svgEl) {
            svgEl.style.maxWidth = '100%';
            svgEl.style.height = 'auto';
            svgEl.style.display = 'block';
            svgEl.style.margin = 'auto';
            svgEl.style.transition = 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)';
          }
        }
      } catch (err) {
        console.error("Mermaid Render Catch:", err);
        if (isMounted) setError('Error de Sintaxis Mermaid: Por favor revisa el código.');
      } finally {
        if (isMounted) setIsRendering(false);
      }
    };

    const timeoutId = setTimeout(renderDiagram, 200);
    return () => { isMounted = false; clearTimeout(timeoutId); };
  }, [code, id]);

  return (
    <div className="relative w-full h-full bg-[#020617] overflow-hidden flex items-center justify-center print:bg-white custom-scrollbar">
      {/* Action Overlay */}
      <div className="absolute bottom-6 right-6 flex flex-row gap-2 z-30 no-print">
        <div className="bg-slate-900/80 backdrop-blur-2xl border border-white/10 rounded-2xl flex p-1.5 shadow-2xl">
          <button onClick={() => setZoom(prev => Math.min(prev + 0.25, 4))} className="p-3 text-slate-400 hover:text-indigo-400 transition-all active:scale-90" title="Zoom In"><ZoomIn size={18} /></button>
          <button onClick={() => setZoom(1)} className="p-3 text-slate-400 hover:text-white transition-all active:scale-90" title="Reset Zoom"><Maximize size={18} /></button>
          <button onClick={() => setZoom(prev => Math.max(prev - 0.25, 0.25))} className="p-3 text-slate-400 hover:text-rose-400 transition-all active:scale-90" title="Zoom Out"><ZoomOut size={18} /></button>
        </div>
      </div>

      {isRendering && (
        <div className="absolute top-8 right-8 flex items-center gap-3 bg-indigo-500/10 text-indigo-400 px-4 py-2 rounded-xl border border-indigo-500/20 backdrop-blur-xl z-20 animate-pulse">
          <Loader2 size={14} className="animate-spin" />
          <span className="text-[10px] font-black uppercase tracking-widest">Rendering...</span>
        </div>
      )}

      {error && (
        <div className="absolute top-8 left-1/2 -translate-x-1/2 flex items-center gap-3 bg-rose-500/10 text-rose-400 px-6 py-3 rounded-2xl border border-rose-500/20 backdrop-blur-xl z-30 shadow-2xl">
          <AlertCircle size={16} />
          <span className="text-[10px] font-black uppercase tracking-widest leading-none">{error}</span>
        </div>
      )}

      <div 
        ref={containerRef}
        className="mermaid transition-transform duration-500 ease-out p-12 lg:p-24 flex items-center justify-center min-w-full min-h-full cursor-grab active:cursor-grabbing"
        style={{ transform: `scale(${zoom})`, transformOrigin: 'center center' }}
      />
    </div>
  );
};

export default MermaidCanvas;
