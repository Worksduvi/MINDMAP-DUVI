
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import EditorPro from './components/EditorPro';
import InvisualPro from './components/InvisualPro';
import TemplatesView from './components/TemplatesView';
import NewMapView from './components/NewMapView';
import SettingsModal from './components/SettingsModal';
import AmpelierChatFloating from './components/AmpelierChatFloating';
import { AppLanguage, AppTheme, AppView, AppError } from './types';
import { TEMPLATES } from './constants';

const App: React.FC = () => {
  const [language, setLanguage] = useState<AppLanguage>('es');
  const [theme, setTheme] = useState<AppTheme>(() => (localStorage.getItem('ampelier_theme') as AppTheme) || 'midnight');
  const [view, setView] = useState<AppView>('dashboard');
  const [mermaidCode, setMermaidCode] = useState<string>(TEMPLATES[0].code);
  const [showSettings, setShowSettings] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [errors, setErrors] = useState<AppError[]>([]);

  useEffect(() => {
    const handleError = (event: ErrorEvent) => {
      const newError: AppError = {
        id: Math.random().toString(36).substring(2, 9),
        message: event.message || "Unknown error",
        timestamp: new Date().toLocaleTimeString(),
        stack: event.error?.stack
      };
      setErrors(prev => [newError, ...prev].slice(0, 50));
    };
    window.addEventListener('error', handleError);
    return () => window.removeEventListener('error', handleError);
  }, []);

  const handleUpdateCode = useCallback((code: string) => {
    setMermaidCode(code);
  }, []);

  const handleNavigate = useCallback((newView: AppView) => {
    setView(newView);
  }, []);

  const handleGenerationComplete = useCallback((code: string) => {
    setMermaidCode(code);
    setView('invisual-pro');
  }, []);

  const handleRefactorUpdate = useCallback((code: string) => {
    setMermaidCode(code);
    setView('invisual-pro');
  }, []);

  const content = useMemo(() => {
    try {
      switch (view) {
        case 'dashboard':
          return <Dashboard language={language} onNavigate={handleNavigate} />;
        case 'editor-pro':
          return <EditorPro language={language} currentCode={mermaidCode} onGenerate={handleGenerationComplete} />;
        case 'invisual-pro':
          return <InvisualPro language={language} code={mermaidCode} onUpdateCode={handleUpdateCode} onBack={() => setView('editor-pro')} />;
        case 'templates-view':
          return (
            <TemplatesView 
              language={language} 
              currentCode={mermaidCode}
              onSelect={(code) => { setMermaidCode(code); setView('invisual-pro'); }} 
              onRefactor={handleRefactorUpdate}
            />
          );
        case 'new-map-view':
          return <NewMapView language={language} onSave={(code) => { setMermaidCode(code); setView('invisual-pro'); }} />;
        default:
          return <Dashboard language={language} onNavigate={handleNavigate} />;
      }
    } catch (err) {
      console.error("View Render Fault:", err);
      return <Dashboard language={language} onNavigate={handleNavigate} />;
    }
  }, [view, language, mermaidCode, handleUpdateCode, handleNavigate, handleGenerationComplete, handleRefactorUpdate]);

  return (
    <div className="flex flex-col h-screen w-screen overflow-hidden bg-[#020617] text-[#f1f5f9] relative">
      <header className="no-print shrink-0 relative z-[100]">
        <Navbar 
          language={language} 
          setLanguage={setLanguage}
          onToggleDashboard={() => setView('dashboard')}
          onOpenSettings={() => setShowSettings(true)}
          currentView={view}
        />
      </header>

      <main className="flex-1 relative overflow-hidden z-[50]">
        {content}
      </main>

      <div className="no-print relative z-[200]">
        <AmpelierChatFloating 
          language={language}
          currentCode={mermaidCode}
          onUpdateCode={handleUpdateCode}
          isOpen={isChatOpen}
          onToggle={() => setIsChatOpen(!isChatOpen)}
        />
      </div>

      {showSettings && (
        <div className="no-print relative z-[500]">
          <SettingsModal 
            language={language}
            theme={theme}
            setTheme={setTheme}
            errors={errors}
            onClearErrors={() => setErrors([])}
            onClose={() => setShowSettings(false)}
          />
        </div>
      )}
    </div>
  );
};

export default App;
