
import { GoogleGenAI } from "@google/genai";
import { GeminiModel } from "../types";

export class GeminiService {
  private getClient(): GoogleGenAI {
    const userKey = localStorage.getItem('ampelier_user_gemini_key');
    const apiKey = (userKey && userKey.trim() !== '') ? userKey : process.env.API_KEY;
    return new GoogleGenAI({ apiKey: apiKey as string });
  }

  private getCurrentModel(): GeminiModel {
    const sessionModel = sessionStorage.getItem('ampelier_active_model');
    return (sessionModel as GeminiModel) || 'gemini-3-pro-preview';
  }

  private cleanMermaidOutput(text: string): string {
    let cleaned = text.replace(/```mermaid/g, '').replace(/```/g, '').trim();
    const keywords = ['mindmap', 'graph', 'flowchart', 'sequenceDiagram', 'gantt', 'classDiagram', 'stateDiagram', 'erDiagram', 'journey', 'pie', 'quadrantChart'];
    let startIndex = -1;
    for (const kw of keywords) {
      const idx = cleaned.toLowerCase().indexOf(kw);
      if (idx !== -1 && (startIndex === -1 || idx < startIndex)) startIndex = idx;
    }
    if (startIndex !== -1) cleaned = cleaned.substring(startIndex);
    if (cleaned.includes('root((') && !cleaned.toLowerCase().startsWith('mindmap')) {
      cleaned = 'mindmap\n' + cleaned;
    }
    return cleaned;
  }

  async processRequest(prompt: string, currentCode: string, languageLabel: string): Promise<string> {
    const ai = this.getClient();
    const modelName = this.getCurrentModel();
    try {
      const response = await ai.models.generateContent({
        model: modelName,
        contents: `SYSTEM: Eres el Arquitecto de IA MindMap Duvi v2.0. 
        IDIOMA: ${languageLabel}. 
        CONTEXTO ACTUAL: ${currentCode}. 
        TAREA: ${prompt}. 
        SALIDA: Devuelve ÚNICAMENTE código Mermaid válido y estético.`,
        config: { 
          temperature: 0.1,
          thinkingConfig: { thinkingBudget: 16000 }
        }
      });
      return this.cleanMermaidOutput(response.text || '');
    } catch (err: any) {
      console.error("Gemini Error:", err);
      throw err;
    }
  }

  async refactorToTemplate(currentCode: string, templateName: string, templateCode: string, languageLabel: string): Promise<string> {
    const ai = this.getClient();
    const modelName = this.getCurrentModel();
    const response = await ai.models.generateContent({
      model: modelName,
      contents: `Refactoriza esta lógica: [${currentCode}] al estilo visual de: [${templateName}] usando: [${templateCode}]. Idioma: ${languageLabel}. Solo código.`,
      config: { temperature: 0.1, thinkingConfig: { thinkingBudget: 8000 } }
    });
    return this.cleanMermaidOutput(response.text || '');
  }

  async mergeWithTemplate(currentCode: string, templateCode: string, languageLabel: string): Promise<string> {
    const ai = this.getClient();
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Fusiona estos dos diagramas en un MindMap coherente:
      1: ${currentCode}
      2: ${templateCode}
      Idioma: ${languageLabel}. Solo código.`,
      config: { temperature: 0.2 }
    });
    return this.cleanMermaidOutput(response.text || '');
  }
}

export const geminiService = new GeminiService();
