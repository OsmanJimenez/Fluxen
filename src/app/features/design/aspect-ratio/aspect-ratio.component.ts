import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { ASPECT_RATIO_DEFINITION } from './aspect-ratio.definition';
import {
  ASPECT_PRESETS,
  analyzeAspectRatio,
  scaleHeightForWidth,
  scaleWidthForHeight,
} from './aspect-ratio.logic';

@Component({
  selector: 'fx-feat-aspect-ratio',
  standalone: true,
  imports: [FormsModule, AtralumeButton, AtralumeBadge, AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './aspect-ratio.component.html',
  styleUrl: './aspect-ratio.component.scss',
})
export class AspectRatioComponent {
  readonly definition = ASPECT_RATIO_DEFINITION;
  readonly presets = ASPECT_PRESETS;

  readonly width = signal(1920);
  readonly height = signal(1080);
  readonly lockRatio = signal(true);
  private lockedRatioW = 16;
  private lockedRatioH = 9;

  readonly computedState = computed(() => {
    try {
      return { data: analyzeAspectRatio(this.width(), this.height()), error: null };
    } catch (err) {
      return { data: null, error: err instanceof Error ? err.message : 'Dimensiones inválidas.' };
    }
  });

  readonly analysis = computed(() => this.computedState().data);
  readonly errorMessage = computed(() => this.computedState().error);

  applyPreset(w: number, h: number): void {
    this.width.set(w);
    this.height.set(h);
    const res = analyzeAspectRatio(w, h);
    this.lockedRatioW = res.ratioW;
    this.lockedRatioH = res.ratioH;
  }

  onWidthChange(nextW: number): void {
    this.width.set(nextW);
    if (this.lockRatio() && nextW > 0) {
      this.height.set(scaleHeightForWidth(nextW, this.lockedRatioW, this.lockedRatioH));
    } else if (nextW > 0 && this.height() > 0) {
      const res = analyzeAspectRatio(nextW, this.height());
      this.lockedRatioW = res.ratioW;
      this.lockedRatioH = res.ratioH;
    }
  }

  onHeightChange(nextH: number): void {
    this.height.set(nextH);
    if (this.lockRatio() && nextH > 0) {
      this.width.set(scaleWidthForHeight(nextH, this.lockedRatioW, this.lockedRatioH));
    } else if (this.width() > 0 && nextH > 0) {
      const res = analyzeAspectRatio(this.width(), nextH);
      this.lockedRatioW = res.ratioW;
      this.lockedRatioH = res.ratioH;
    }
  }

  swapDimensions(): void {
    const w = this.width();
    const h = this.height();
    this.width.set(h);
    this.height.set(w);
    const tmp = this.lockedRatioW;
    this.lockedRatioW = this.lockedRatioH;
    this.lockedRatioH = tmp;
  }
}
