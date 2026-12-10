import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  OnDestroy,
  ViewChild,
  signal,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { WEBCAM_PHOTO_DEFINITION } from './webcam-photo.definition';
import {
  CapturedShot,
  captureVideoFrameToPng,
  formatShotFileName,
  isCameraApiSupported,
} from './webcam-photo.logic';

@Component({
  selector: 'fx-feat-webcam-photo',
  standalone: true,
  imports: [FormsModule, AtralumeBadge, AtralumeButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './webcam-photo.component.html',
  styleUrl: './webcam-photo.component.scss',
})
export class WebcamPhotoComponent implements OnDestroy {
  readonly definition = WEBCAM_PHOTO_DEFINITION;
  readonly cameraSupported = isCameraApiSupported();

  @ViewChild('videoEl') videoRef?: ElementRef<HTMLVideoElement>;

  readonly active = signal(false);
  readonly mirror = signal(true);
  readonly countdownSec = signal(0);
  readonly remainingSec = signal<number | null>(null);
  readonly shots = signal<CapturedShot[]>([]);
  readonly errorMessage = signal<string | null>(null);

  private stream: MediaStream | null = null;
  private timerId: ReturnType<typeof setInterval> | null = null;

  async startCamera(): Promise<void> {
    if (!this.cameraSupported) {
      this.errorMessage.set('Este navegador no expone navigator.mediaDevices.getUserMedia.');
      return;
    }
    this.errorMessage.set(null);
    try {
      this.stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 720 } },
        audio: false,
      });
      this.active.set(true);
      setTimeout(() => {
        const video = this.videoRef?.nativeElement;
        if (video && this.stream) {
          video.srcObject = this.stream;
          void video.play();
        }
      }, 0);
    } catch (err) {
      this.errorMessage.set(
        err instanceof Error
          ? `No se pudo acceder a la cámara: ${err.message}`
          : 'Permiso de cámara denegado o dispositivo no disponible.',
      );
    }
  }

  stopCamera(): void {
    this.clearTimer();
    if (this.stream) {
      this.stream.getTracks().forEach((t) => t.stop());
      this.stream = null;
    }
    this.active.set(false);
  }

  triggerCapture(): void {
    const delay = this.countdownSec();
    if (delay <= 0) {
      void this.captureNow();
      return;
    }
    this.clearTimer();
    this.remainingSec.set(delay);
    this.timerId = setInterval(() => {
      const rem = (this.remainingSec() ?? 1) - 1;
      if (rem <= 0) {
        this.clearTimer();
        void this.captureNow();
      } else {
        this.remainingSec.set(rem);
      }
    }, 1000);
  }

  async captureNow(): Promise<void> {
    const video = this.videoRef?.nativeElement;
    if (!video || !this.active()) return;
    try {
      const { blob, width, height } = await captureVideoFrameToPng(video, this.mirror());
      const shot: CapturedShot = {
        id: `${Date.now()}`,
        timestamp: new Date().toLocaleTimeString(),
        width,
        height,
        blob,
        url: URL.createObjectURL(blob),
      };
      this.shots.set([shot, ...this.shots()]);
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'Error al capturar fotograma.');
    }
  }

  downloadShot(shot: CapturedShot): void {
    triggerBlobDownload(shot.blob, formatShotFileName());
  }

  ngOnDestroy(): void {
    this.stopCamera();
    for (const s of this.shots()) URL.revokeObjectURL(s.url);
  }

  private clearTimer(): void {
    if (this.timerId !== null) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
    this.remainingSec.set(null);
  }
}
