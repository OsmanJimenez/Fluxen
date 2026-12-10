import { ChangeDetectionStrategy, Component, OnDestroy, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { SCREEN_RECORDER_DEFINITION } from './screen-recorder.definition';
import { pickSupportedVideoMime } from './screen-recorder.logic';

@Component({
  selector: 'fx-feat-screen-recorder',
  standalone: true,
  imports: [AtralumeBadge, AtralumeButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './screen-recorder.component.html',
  styleUrl: './screen-recorder.component.scss',
})
export class ScreenRecorderComponent implements OnDestroy {
  readonly definition = SCREEN_RECORDER_DEFINITION;
  readonly recording = signal(false);
  readonly blob = signal<Blob | null>(null);
  readonly previewUrl = signal<string | null>(null);
  readonly errorMessage = signal<string | null>(null);

  private recorder: MediaRecorder | null = null;
  private stream: MediaStream | null = null;
  private chunks: Blob[] = [];

  async start(): Promise<void> {
    this.errorMessage.set(null);
    try {
      if (!navigator.mediaDevices?.getDisplayMedia) {
        throw new Error('Tu navegador no soporta grabación de pantalla (getDisplayMedia).');
      }
      this.stream = await navigator.mediaDevices.getDisplayMedia({ video: true, audio: true });
      const mimeType = pickSupportedVideoMime();
      this.chunks = [];
      this.recorder = new MediaRecorder(this.stream, mimeType ? { mimeType } : undefined);
      this.recorder.ondataavailable = (ev) => { if (ev.data.size > 0) this.chunks.push(ev.data); };
      this.recorder.onstop = () => {
        const out = new Blob(this.chunks, { type: this.recorder?.mimeType || 'video/webm' });
        const prev = this.previewUrl();
        if (prev) URL.revokeObjectURL(prev);
        this.blob.set(out);
        this.previewUrl.set(URL.createObjectURL(out));
        this.recording.set(false);
      };
      this.stream.getVideoTracks()[0]?.addEventListener('ended', () => { if (this.recording()) this.stop(); });
      this.recorder.start();
      this.recording.set(true);
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'No se pudo iniciar la captura de pantalla.');
    }
  }

  stop(): void {
    this.recorder?.stop();
    this.stream?.getTracks().forEach((t) => t.stop());
    this.stream = null;
  }

  download(): void { const b = this.blob(); if (b) triggerBlobDownload(b, 'screen-recording.webm'); }
  ngOnDestroy(): void { if (this.recording()) this.stop(); const u = this.previewUrl(); if (u) URL.revokeObjectURL(u); }
}
