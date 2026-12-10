import { ChangeDetectionStrategy, Component, ElementRef, OnDestroy, signal, viewChild } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { VIDEO_SPEED_DEFINITION } from './video-speed.definition';
import { computeAdjustedDuration } from './video-speed.logic';

@Component({
  selector: 'fx-feat-video-speed',
  standalone: true,
  imports: [AtralumeBadge, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './video-speed.component.html',
  styleUrl: './video-speed.component.scss',
})
export class VideoSpeedComponent implements OnDestroy {
  readonly definition = VIDEO_SPEED_DEFINITION;
  readonly vidRef = viewChild<ElementRef<HTMLVideoElement>>('vid');
  readonly videoUrl = signal<string | null>(null);
  readonly rate = signal(1.5);
  readonly origDuration = signal(0);

  adjustedDuration(): number { return computeAdjustedDuration(this.origDuration(), this.rate()); }

  onFile(e: Event): void {
    const i = e.target as HTMLInputElement;
    const f = i.files?.[0];
    if (!f) return;
    const prev = this.videoUrl();
    if (prev) URL.revokeObjectURL(prev);
    this.videoUrl.set(URL.createObjectURL(f));
    i.value = '';
  }

  onMetadata(e: Event): void {
    const v = e.target as HTMLVideoElement;
    this.origDuration.set(v.duration || 0);
    v.playbackRate = this.rate();
  }

  onRate(e: Event): void {
    const val = Number((e.target as HTMLInputElement).value);
    if (!Number.isFinite(val)) return;
    this.rate.set(val);
    const vid = this.vidRef()?.nativeElement;
    if (vid) vid.playbackRate = val;
  }

  ngOnDestroy(): void { const u = this.videoUrl(); if (u) URL.revokeObjectURL(u); }
}
