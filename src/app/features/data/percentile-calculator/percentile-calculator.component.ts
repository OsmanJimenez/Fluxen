import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { PERCENTILE_CALCULATOR_DEFINITION } from './percentile-calculator.definition';
import { calculatePercentiles } from './percentile-calculator.logic';

@Component({
  selector: 'fx-feat-percentile-calculator',
  standalone: true,
  imports: [FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './percentile-calculator.component.html',
  styleUrl: './percentile-calculator.component.scss',
})
export class PercentileCalculatorComponent {
  readonly definition = PERCENTILE_CALCULATOR_DEFINITION;
  readonly rawNumbers = signal('12, 15, 18, 22, 25, 29, 31, 35, 42, 58, 74, 95');
  readonly customP = signal(90);

  readonly evalState = computed(() => {
    try { return { data: calculatePercentiles(this.rawNumbers(), this.customP()), error: null }; }
    catch (err) { return { data: null, error: err instanceof Error ? err.message : 'Datos inválidos.' }; }
  });

  onInput(e: Event): void { this.rawNumbers.set((e.target as HTMLTextAreaElement).value); }
  onP(e: Event): void { const v = Number((e.target as HTMLInputElement).value); if (Number.isFinite(v)) this.customP.set(Math.max(0, Math.min(100, v))); }
}
