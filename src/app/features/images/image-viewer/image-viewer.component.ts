import { ChangeDetectionStrategy, Component, HostListener, OnDestroy, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { IMAGE_VIEWER_DEFINITION } from './image-viewer.definition';
import {
  ViewerSlide,
  clampViewerZoom,
  nextRotation,
  nextSlideIndex,
} from './image-viewer.logic';

@Component({
  selector: 'fx-feat-image-viewer',
  standalone: true,
  imports: [FormsModule, AtralumeBadge, AtralumeButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './image-viewer.component.html',
  styleUrl: './image-viewer.component.scss',
})
export class ImageViewerComponent implements OnDestroy {
  readonly definition = IMAGE_VIEWER_DEFINITION;

  readonly slides = signal<ViewerSlide[]>([]);
  readonly activeIndex = signal(0);
  readonly zoomPct = signal(100);
  readonly rotationDeg = signal(0);
  readonly backdrop = signal<'dark' | 'light' | 'checker'>('dark');

  readonly activeSlide = computed(() => this.slides()[this.activeIndex()] ?? null);
  readonly transformCss = computed(
    () => `scale(${this.zoomPct() / 100}) rotate(${this.rotationDeg()}deg)`,
  );

  onFilesSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const files = Array.from(input.files ?? []);
    if (files.length === 0) return;
    const added: ViewerSlide[] = files.map((f, idx) => ({
      id: `${Date.now()}-${idx}-${f.name}`,
      name: f.name,
      size: f.size,
      url: URL.createObjectURL(f),
    }));
    this.slides.set([...this.slides(), ...added]);
    input.value = '';
  }

  stepSlide(delta: number): void {
    this.activeIndex.set(nextSlideIndex(this.activeIndex(), this.slides().length, delta));
    this.rotationDeg.set(0);
  }

  adjustZoom(delta: number): void {
    this.zoomPct.set(clampViewerZoom(this.zoomPct() + delta));
  }

  resetView(): void {
    this.zoomPct.set(100);
    this.rotationDeg.set(0);
  }

  rotateRight(): void {
    this.rotationDeg.set(nextRotation(this.rotationDeg(), 90));
  }

  clearAll(): void {
    for (const s of this.slides()) URL.revokeObjectURL(s.url);
    this.slides.set([]);
    this.activeIndex.set(0);
    this.resetView();
  }

  @HostListener('window:keydown', ['$event'])
  onKeyDown(ev: KeyboardEvent): void {
    if (this.slides().length === 0) return;
    if (ev.key === 'ArrowRight') this.stepSlide(1);
    else if (ev.key === 'ArrowLeft') this.stepSlide(-1);
    else if (ev.key === '+' || ev.key === '=') this.adjustZoom(25);
    else if (ev.key === '-') this.adjustZoom(-25);
    else if (ev.key === '0') this.resetView();
  }

  ngOnDestroy(): void {
    for (const s of this.slides()) URL.revokeObjectURL(s.url);
  }
}
