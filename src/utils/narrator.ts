import { mathToIndonesianSpeech } from './mathSpeech';

export type NarratorStatus = 'idle' | 'speaking' | 'paused' | 'unsupported';

export interface NarratorController {
  isSupported: boolean;
  status: NarratorStatus;
  activeLabel: string;
  speak: (rawText: string, label: string) => void;
  pause: () => void;
  resume: () => void;
  stop: () => void;
  replay: () => void;
  subscribe: (listener: (status: NarratorStatus, label: string) => void) => () => void;
}

class MrJoNarratorService implements NarratorController {
  private currentRawText = '';
  private currentLabel = '';
  private currentStatus: NarratorStatus = 'idle';
  private listeners = new Set<(status: NarratorStatus, label: string) => void>();
  private utteranceQueue: string[] = [];
  private queueIndex = 0;

  get isSupported(): boolean {
    return typeof window !== 'undefined' && 'speechSynthesis' in window;
  }

  get status(): NarratorStatus {
    return this.isSupported ? this.currentStatus : 'unsupported';
  }

  get activeLabel(): string {
    return this.currentLabel;
  }

  private notify() {
    const st = this.status;
    this.listeners.forEach((fn) => fn(st, this.currentLabel));
  }

  private pickBestVoice(): SpeechSynthesisVoice | null {
    if (!this.isSupported) return null;
    const voices = window.speechSynthesis.getVoices();
    if (!voices.length) return null;

    const idVoices = voices.filter(
      (v) =>
        v.lang.toLowerCase().startsWith('id') ||
        v.name.toLowerCase().includes('indonesia')
    );

    const maleHint = (v: SpeechSynthesisVoice) =>
      /(male|pria|ardhi|damayanti|andika|gadis|google bahasa indonesia)/i.test(v.name) &&
      !/(female|wanita|gadis|damayanti)/i.test(v.name);

    const preferredMaleId = idVoices.find(maleHint);
    if (preferredMaleId) return preferredMaleId;
    if (idVoices[0]) return idVoices[0];

    const msOrGoogle = voices.find((v) => /google|microsoft|natural/i.test(v.name));
    return msOrGoogle ?? voices[0];
  }

  private splitIntoChunks(spokenText: string): string[] {
    // Split cleanly by sentences so long explanations never stall Chrome speechSynthesis
    const rawParts = spokenText
      .split(/(?<=[.!?])\s+/)
      .map((s) => s.trim())
      .filter(Boolean);

    const chunks: string[] = [];
    for (const part of rawParts) {
      if (part.length <= 220) {
        chunks.push(part);
      } else {
        const sub = part.split(/,\s+/).filter(Boolean);
        let buf = '';
        for (const piece of sub) {
          if ((buf + ', ' + piece).length > 200 && buf) {
            chunks.push(buf);
            buf = piece;
          } else {
            buf = buf ? `${buf}, ${piece}` : piece;
          }
        }
        if (buf) chunks.push(buf);
      }
    }
    return chunks.length ? chunks : [spokenText];
  }

  private speakNextChunk() {
    if (!this.isSupported) return;
    if (this.queueIndex >= this.utteranceQueue.length) {
      this.currentStatus = 'idle';
      this.notify();
      return;
    }

    const chunk = this.utteranceQueue[this.queueIndex];
    const utterance = new SpeechSynthesisUtterance(chunk);
    utterance.lang = 'id-ID';
    utterance.rate = 0.98;
    utterance.pitch = 0.92; // Warm, clear adult male tutor tone
    utterance.volume = 1;

    const voice = this.pickBestVoice();
    if (voice) {
      utterance.voice = voice;
    }

    utterance.onend = () => {
      if (this.currentStatus === 'speaking') {
        this.queueIndex += 1;
        this.speakNextChunk();
      }
    };

    utterance.onerror = () => {
      this.currentStatus = 'idle';
      this.notify();
    };

    window.speechSynthesis.speak(utterance);
  }

  speak(rawText: string, label: string): void {
    if (!this.isSupported) {
      this.currentStatus = 'unsupported';
      this.notify();
      return;
    }

    window.speechSynthesis.cancel();
    this.currentRawText = rawText;
    this.currentLabel = label;

    const spoken = mathToIndonesianSpeech(rawText);
    this.utteranceQueue = this.splitIntoChunks(spoken);
    this.queueIndex = 0;
    this.currentStatus = 'speaking';
    this.notify();
    this.speakNextChunk();
  }

  pause(): void {
    if (!this.isSupported) return;
    if (this.currentStatus === 'speaking') {
      window.speechSynthesis.pause();
      this.currentStatus = 'paused';
      this.notify();
    }
  }

  resume(): void {
    if (!this.isSupported) return;
    if (this.currentStatus === 'paused') {
      window.speechSynthesis.resume();
      this.currentStatus = 'speaking';
      this.notify();
    }
  }

  stop(): void {
    if (!this.isSupported) return;
    window.speechSynthesis.cancel();
    this.utteranceQueue = [];
    this.queueIndex = 0;
    this.currentStatus = 'idle';
    this.notify();
  }

  replay(): void {
    if (!this.currentRawText) return;
    this.speak(this.currentRawText, this.currentLabel);
  }

  subscribe(listener: (status: NarratorStatus, label: string) => void): () => void {
    this.listeners.add(listener);
    listener(this.status, this.currentLabel);
    return () => {
      this.listeners.delete(listener);
    };
  }
}

export const mrJoNarrator = new MrJoNarratorService();
