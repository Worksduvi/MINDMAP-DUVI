
export type AppLanguage = 'es' | 'en' | 'zh' | 'hi' | 'ru' | 'ms' | 'ja' | 'tl';
export type AppTheme = 'midnight' | 'snow' | 'cyber' | 'forest' | 'ocean';

export type AppView = 'dashboard' | 'editor-pro' | 'invisual-pro' | 'templates-view' | 'new-map-view';

export type GeminiModel = 'gemini-3-pro-preview' | 'gemini-3-flash-preview' | 'gemini-2.5-flash-native-audio-preview-12-2025' | 'gemini-flash-lite-latest';

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  metadata?: {
    mermaidCode?: string;
    suggestions?: string[];
  };
}

export interface AppSession {
  id: string;
  timestamp: string;
  browser: string;
  country: string;
  duration: string;
}

export interface AppError {
  id: string;
  message: string;
  timestamp: string;
  stack?: string;
}
