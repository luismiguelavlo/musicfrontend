class AudioService {
  private audio: HTMLAudioElement | null = null;
  private onPlayCallback: (() => void) | null = null;
  private onPauseCallback: (() => void) | null = null;
  private onEndedCallback: (() => void) | null = null;

  constructor() {
    this.initAudio();
  }

  private initAudio() {
    if (typeof window !== 'undefined' && !this.audio) {
      this.audio = new Audio();
      this.audio.volume = 0.75;
      
      this.audio.addEventListener('play', () => {
        this.onPlayCallback?.();
      });
      
      this.audio.addEventListener('pause', () => {
        this.onPauseCallback?.();
      });
      
      this.audio.addEventListener('ended', () => {
        this.onEndedCallback?.();
      });
    }
  }

  setCallbacks(onPlay: () => void, onPause: () => void, onEnded: () => void) {
    this.onPlayCallback = onPlay;
    this.onPauseCallback = onPause;
    this.onEndedCallback = onEnded;
  }

  playSong(audioUrl: string): Promise<void> {
    if (!this.audio) return Promise.reject('Audio not initialized');
    
    this.audio.pause();
    this.audio.src = audioUrl;
    this.audio.load();
    
    return this.audio.play();
  }

  togglePlayPause(): Promise<void> {
    if (!this.audio) return Promise.reject('Audio not initialized');
    
    if (this.audio.paused) {
      return this.audio.play();
    } else {
      this.audio.pause();
      return Promise.resolve();
    }
  }

  setVolume(volume: number) {
    if (this.audio) {
      this.audio.volume = volume / 100;
    }
  }

  getCurrentTime(): number {
    return this.audio?.currentTime || 0;
  }

  getDuration(): number {
    return this.audio?.duration || 0;
  }

  isPaused(): boolean {
    return this.audio?.paused || true;
  }
}

export const audioService = new AudioService();
