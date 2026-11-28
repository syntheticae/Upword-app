/**
 * Browser & iOS WKWebView Audio Recorder helper for Speaking & Shadowing practice.
 * Negotiates audio/mp4 (AAC) on iOS WebKit so <audio> playback works reliably,
 * and guarantees microphone MediaStream track teardown on stop or unmount.
 */
const PREFERRED_MIME_TYPES = [
  'audio/mp4',
  'audio/mp4;codecs=mp4a.40.2',
  'audio/webm;codecs=opus',
  'audio/webm',
  'audio/ogg;codecs=opus',
];

function selectSupportedMimeType(): string {
  if (typeof MediaRecorder === 'undefined' || typeof MediaRecorder.isTypeSupported !== 'function') {
    return '';
  }
  for (const candidate of PREFERRED_MIME_TYPES) {
    try {
      if (MediaRecorder.isTypeSupported(candidate)) return candidate;
    } catch {
      // continue
    }
  }
  return '';
}

export class BrowserAudioRecorder {
  private mediaRecorder: MediaRecorder | null = null;
  private stream: MediaStream | null = null;
  private audioChunks: Blob[] = [];
  private audioUrl: string | null = null;
  private negotiatedMime = '';
  private disposed = false;

  private stopTracks(target?: MediaStream | null): void {
    const s = target ?? this.stream;
    if (!s) return;
    try {
      s.getTracks().forEach((track) => track.stop());
    } catch {
      // ignore
    }
    if (!target || target === this.stream) {
      this.stream = null;
    }
  }

  async startRecording(): Promise<boolean> {
    if (typeof window === 'undefined' || !navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
      console.warn('Audio recording is not supported in this browser');
      return false;
    }

    try {
      this.cleanup();
      this.disposed = false;
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

      // Component unmounted while user was granting microphone permission
      if (this.disposed) {
        this.stopTracks(stream);
        return false;
      }

      this.stream = stream;
      this.negotiatedMime = selectSupportedMimeType();
      this.mediaRecorder = this.negotiatedMime
        ? new MediaRecorder(stream, { mimeType: this.negotiatedMime })
        : new MediaRecorder(stream);
      this.audioChunks = [];

      this.mediaRecorder.ondataavailable = (event) => {
        if (event.data && event.data.size > 0) {
          this.audioChunks.push(event.data);
        }
      };

      this.mediaRecorder.onerror = () => {
        this.stopTracks();
      };

      this.mediaRecorder.start();
      return true;
    } catch (err) {
      this.stopTracks();
      console.error('Failed to start audio recording:', err);
      return false;
    }
  }

  stopRecording(): Promise<string | null> {
    return new Promise((resolve) => {
      const recorder = this.mediaRecorder;
      if (!recorder || recorder.state === 'inactive') {
        this.stopTracks();
        resolve(null);
        return;
      }

      recorder.onstop = () => {
        const resolvedType =
          recorder.mimeType ||
          this.audioChunks[0]?.type ||
          this.negotiatedMime ||
          'audio/mp4';
        const audioBlob = new Blob(this.audioChunks, { type: resolvedType });
        if (this.audioUrl) {
          URL.revokeObjectURL(this.audioUrl);
        }
        this.audioUrl = URL.createObjectURL(audioBlob);
        this.stopTracks();
        resolve(this.audioUrl);
      };

      try {
        recorder.stop();
      } catch {
        this.stopTracks();
        resolve(null);
      }
    });
  }

  revokeAudioUrl(): void {
    if (this.audioUrl) {
      URL.revokeObjectURL(this.audioUrl);
      this.audioUrl = null;
    }
  }

  cleanup(): void {
    this.disposed = true;
    this.revokeAudioUrl();
    if (this.mediaRecorder) {
      try {
        this.mediaRecorder.onstop = null;
        this.mediaRecorder.ondataavailable = null;
        if (this.mediaRecorder.state !== 'inactive') {
          this.mediaRecorder.stop();
        }
      } catch {
        // ignore
      }
      this.mediaRecorder = null;
    }
    this.stopTracks();
    this.audioChunks = [];
  }
}
