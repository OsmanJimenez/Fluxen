import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { SPACING_CALCULATOR_DEFINITION } from './spacing-calculator.definition';
import {
  SpacingScaleMode,
  formatSpacingCss,
  formatSpacingJson,
  generateSpacingScale,
  pxToRem,
  remToPx,
} from './spacing-calculator.logic';

@Component({
  selector: 'fx-feat-spacing-calculator',
  standalone: true,
  imports: [FormsModule, AtralumeButton, AtralumeBadge, AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './spacing-calculator.component.html',
  styleUrl: './spacing-calculator.component.scss',
})
export class SpacingCalculatorComponent {
  readonly definition = SPACING_CALCULATOR_DEFINITION;

  readonly rootFontSizePx = signal(16);
  readonly pxInput = signal(24);
  readonly remInput = signal(1.5);

  readonly baseUnitPx = signal(4);
  readonly mode = signal<SpacingScaleMode>('tailwind');
  readonly prefix = signal('--space');
  readonly steps = signal(12);
  readonly exportFormat = signal<'css' | 'json'>('css');

  readonly scaleState = computed(() => {
    try {
      const items = generateSpacingScale({
        baseUnitPx: this.baseUnitPx(),
        rootFontSizePx: this.rootFontSizePx(),
        mode: this.mode(),
        prefix: this.prefix(),
        steps: this.steps(),
      });
      return { items, error: null };
    } catch (err) {
      return { items: [], error: err instanceof Error ? err.message : 'Parámetros inválidos.' };
    }
  });

  readonly scale = computed(() => this.scaleState().items);
  readonly errorMessage = computed(() => this.scaleState().error);
  readonly maxPx = computed(() => {
    const items = this.scale();
    return items.length > 0 ? Math.max(...items.map((i) => i.px), 1) : 1;
  });

  readonly exportedCode = computed(() => {
    const items = this.scale();
    return this.exportFormat() === 'css' ? formatSpacingCss(items) : formatSpacingJson(items);
  });

  onPxChange(px: number): void {
    this.pxInput.set(px);
    if (Number.isFinite(px) && this.rootFontSizePx() > 0) {
      this.remInput.set(pxToRem(px, this.rootFontSizePx()));
    }
  }

  onRemChange(rem: number): void {
    this.remInput.set(rem);
    if (Number.isFinite(rem) && this.rootFontSizePx() > 0) {
      this.pxInput.set(remToPx(rem, this.rootFontSizePx()));
    }
  }

  onRootChange(root: number): void {
    this.rootFontSizePx.set(root);
    if (Number.isFinite(root) && root > 0 && Number.isFinite(this.pxInput())) {
      this.remInput.set(pxToRem(this.pxInput(), root));
    }
  }

  barWidthPercent(px: number): number {
    return Math.max(2, Math.min(100, (px / this.maxPx()) * 100));
  }
}
