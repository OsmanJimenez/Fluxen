import { ChangeDetectionStrategy, Component, OnDestroy, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { WEBCAM_RECORDER_DEFINITION } from './webcam-recorder.definition';
import { pickWebcamVideoMime } from './webcam-recorder.logic';

@Component({
  selector: 'fx-feat-webcam-recorder',
  standalone: true,
  imports: [AtralumeBadge, AtralumeButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './webcam-recorder.component.html',
  styleUrl: './webcam-recorder.component.scss',
})
export class WebcamRecorderComponent implements OnDestroy {
  readonly definition = WEBCAM_RECORDER_DEFINITION;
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
      if (!navigator.mediaDevices?.getUserMedia) {
        throw new Error('Tu navegador no permite acceso a la cámara (getUserMedia).');
      }
      this.stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      const mimeType = pickWebcamVideoMime();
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
      this.recorder.start();
      this.recording.set(true);
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'No se pudo iniciar la grabación de cámara.');
    }
  }

  stop(): void {
    this.recorder?.stop();
    this.stream?.getTracks().forEach((t) => t.stop());
    this.stream = null;
  }

  download(): void { const b = this.blob(); if (b) triggerBlobDownload(b, 'webcam-recording.webm'); }
  ngOnDestroy(): void { if (this.recording()) this.stop(); const u = this.previewUrl(); if (u) URL.revokeObjectURL(u); }
}
