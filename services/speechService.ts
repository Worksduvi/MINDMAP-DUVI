
export class SpeechService {
  private recognition: any;
  private isSupported: boolean;

  constructor() {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    this.isSupported = !!SpeechRecognition;
    if (this.isSupported) {
      this.recognition = new SpeechRecognition();
      this.recognition.continuous = false;
      this.recognition.interimResults = false;
    }
  }

  startListening(language: string, onResult: (text: string) => void, onError: (err: any) => void) {
    if (!this.isSupported) {
      onError('Speech recognition not supported in this browser.');
      return;
    }

    this.recognition.lang = language;
    this.recognition.onresult = (event: any) => {
      const text = event.results[0][0].transcript;
      onResult(text);
    };

    this.recognition.onerror = (event: any) => {
      onError(event.error);
    };

    this.recognition.start();
  }

  stopListening() {
    if (this.recognition) {
      this.recognition.stop();
    }
  }

  checkSupport() {
    return this.isSupported;
  }
}

export const speechService = new SpeechService();
