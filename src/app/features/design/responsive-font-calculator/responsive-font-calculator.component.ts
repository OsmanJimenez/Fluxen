import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { RESPONSIVE_FONT_CALCULATOR_DEFINITION } from './responsive-font-calculator.definition';
import {
  calculateFluidClamp,
  evaluateFontSizeAtViewport,
} from './responsive-font-calculator.logic';

@Component({
  selector: 'fx-feat-responsive-font-calculator',
  standalone: true,
  imports: [FormsModule, AtralumeBadge, AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './responsive-font-calculator.component.html',
  styleUrl: './responsive-font-calculator.component.scss',
})
export class ResponsiveFontCalculatorComponent {
  readonly definition = RESPONSIVE_FONT_CALCULATOR_DEFINITION;

  readonly minFontPx = signal(18);
  readonly maxFontPx = signal(48);
  readonly minViewportPx = signal(360);
  readonly maxViewportPx = signal(1280);
  readonly rootFontPx = signal(16);
  readonly simulatedViewportPx = signal(768);
  readonly sampleText = signal('Tipografía fluida con CSS clamp()');

  readonly inputState = computed(() => ({
    minFontPx: this.minFontPx(),
    maxFontPx: this.maxFontPx(),
    minViewportPx: this.minViewportPx(),
    maxViewportPx: this.maxViewportPx(),
    rootFontPx: this.rootFontPx(),
  }));

  readonly resultState = computed(() => {
    try {
      return { data: calculateFluidClamp(this.inputState()), error: null };
    } catch (err) {
      return { data: null, error: err instanceof Error ? err.message : 'Parámetros inválidos.' };
    }
  });

  readonly result = computed(() => this.resultState().data);
  readonly errorMessage = computed(() => this.resultState().error);

  readonly previewFontPx = computed(() => {
    if (!this.result()) return this.minFontPx();
    return evaluateFontSizeAtViewport(this.inputState(), this.simulatedViewportPx());
  });

  readonly checkpoints = computed(() => {
    if (!this.result()) return [];
    const widths = [360, 480, 768, 1024, 1280, 1440];
    return widths.map((vw) => ({
      vw,
      px: evaluateFontSizeAtViewport(this.inputState(), vw),
    }));
  });
}
