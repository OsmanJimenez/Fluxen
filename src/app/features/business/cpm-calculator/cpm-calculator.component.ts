import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { CPM_CALCULATOR_DEFINITION } from './cpm-calculator.definition';
import { calculateCpm } from './cpm-calculator.logic';

@Component({
  selector: 'fx-feat-cpm-calculator',
  standalone: true,
  imports: [AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './cpm-calculator.component.html',
  styleUrl: './cpm-calculator.component.scss',
})
export class CpmCalculatorComponent {
  readonly definition = CPM_CALCULATOR_DEFINITION;

  readonly adSpend = signal(450);
  readonly impressions = signal(75000);
  readonly targetImpressions = signal(250000);

  readonly evaluation = computed(() => {
    try {
      const data = calculateCpm({ adSpend: this.adSpend(), impressions: this.impressions(), targetImpressions: this.targetImpressions() });
      const summaryText = data.metrics.map((m) => `${m.label}: ${m.value}`).join('\n');
      return { data, summaryText, error: null };
    } catch (err) {
      return {
        data: null,
        summaryText: '',
        error: err instanceof Error ? err.message : 'Valores inválidos.',
      };
    }
  });

  onNum(target: { set(v: number): void }, event: Event): void {
    const val = Number((event.target as HTMLInputElement).value);
    if (Number.isFinite(val)) target.set(val);
  }
}
