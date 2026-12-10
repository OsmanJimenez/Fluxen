import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { TYPE_SCALE_DEFINITION } from './type-scale.definition';
import {
  TYPE_SCALE_RATIOS,
  formatTypeScaleCss,
  generateTypeScale,
} from './type-scale.logic';

@Component({
  selector: 'fx-feat-type-scale',
  standalone: true,
  imports: [FormsModule, AtralumeBadge, AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './type-scale.component.html',
  styleUrl: './type-scale.component.scss',
})
export class TypeScaleComponent {
  readonly definition = TYPE_SCALE_DEFINITION;
  readonly ratios = TYPE_SCALE_RATIOS;

  readonly basePx = signal(16);
  readonly ratio = signal(1.25);
  readonly rootPx = signal(16);
  readonly stepsUp = signal(5);
  readonly sampleText = signal('El diseño tipográfico estructura la lectura.');

  readonly scaleState = computed(() => {
    try {
      const steps = generateTypeScale(this.basePx(), this.ratio(), this.rootPx(), this.stepsUp(), 2);
      return { steps, error: null };
    } catch (err) {
      return { steps: [], error: err instanceof Error ? err.message : 'Parámetros inválidos.' };
    }
  });

  readonly steps = computed(() => this.scaleState().steps);
  readonly errorMessage = computed(() => this.scaleState().error);
  readonly cssOutput = computed(() => formatTypeScaleCss(this.steps()));
}
