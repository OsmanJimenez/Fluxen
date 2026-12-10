import { ChangeDetectionStrategy, Component, OnDestroy, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { VOICE_RECORDER_DEFINITION } from './voice-recorder.definition';
import { formatRecordingTimer, pickSupportedAudioMime } from './voice-recorder.logic';

@Component({
  selector: 'fx-feat-voice-recorder',
  standalone: true,
  imports: [AtralumeBadge, AtralumeButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './voice-recorder.component.html',
  styleUrl: './voice-recorder.component.scss',
})
export class VoiceRecorderComponent implements OnDestroy {
  readonly definition = VOICE_RECORDER_DEFINITION;
  readonly recording = signal(false);
  readonly elapsedSec = signal(0);
  readonly recordedBlob = signal<Blob | null>(null);
  readonly previewUrl = signal<string | null>(null);
  readonly errorMessage = signal<string | null>(null);

  private mediaRecorder: MediaRecorder | null = null;
  private stream: MediaStream | null = null;
  private timerId: ReturnType<typeof setInterval> | null = null;
  private chunks: Blob[] = [];

  formatTimer(s: number): string { return formatRecordingTimer(s); }

  async start(): Promise<void> {
    this.errorMessage.set(null);
    try {
      if (!navigator.mediaDevices?.getUserMedia) {
        throw new Error('Tu navegador no permite acceso al micrófono (getUserMedia).');
      }
      this.stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mimeType = pickSupportedAudioMime();
      this.chunks = [];
      this.mediaRecorder = new MediaRecorder(this.stream, mimeType ? { mimeType } : undefined);
      this.mediaRecorder.ondataavailable = (ev) => { if (ev.data.size > 0) this.chunks.push(ev.data); };
      this.mediaRecorder.onstop = () => {
        const blob = new Blob(this.chunks, { type: this.mediaRecorder?.mimeType || 'audio/webm' });
        const prev = this.previewUrl();
        if (prev) URL.revokeObjectURL(prev);
        this.recordedBlob.set(blob);
        this.previewUrl.set(URL.createObjectURL(blob));
      };
      this.mediaRecorder.start();
      this.elapsedSec.set(0);
      this.recording.set(true);
      this.timerId = setInterval(() => this.elapsedSec.update((v) => v + 1), 1000);
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'No se pudo iniciar la grabación.');
    }
  }

  stop(): void {
    if (this.timerId) { clearInterval(this.timerId); this.timerId = null; }
    this.mediaRecorder?.stop();
    this.stream?.getTracks().forEach((t) => t.stop());
    this.stream = null;
    this.recording.set(false);
  }

  download(): void {
    const b = this.recordedBlob();
    if (!b) return;
    const ext = b.type.includes('mp4') ? 'm4a' : b.type.includes('ogg') ? 'ogg' : 'webm';
    triggerBlobDownload(b, `grabacion-voz.${ext}`);
  }

  ngOnDestroy(): void {
    if (this.recording()) this.stop();
    const u = this.previewUrl();
    if (u) URL.revokeObjectURL(u);
  }
}
