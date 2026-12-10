import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { CTR_CALCULATOR_DEFINITION } from './ctr-calculator.definition';
import { calculateCtr } from './ctr-calculator.logic';

@Component({
  selector: 'fx-feat-ctr-calculator',
  standalone: true,
  imports: [AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './ctr-calculator.component.html',
  styleUrl: './ctr-calculator.component.scss',
})
export class CtrCalculatorComponent {
  readonly definition = CTR_CALCULATOR_DEFINITION;

  readonly clicks = signal(1250);
  readonly impressions = signal(50000);
  readonly targetCtrPercent = signal(3.5);

  readonly evaluation = computed(() => {
    try {
      const data = calculateCtr({ clicks: this.clicks(), impressions: this.impressions(), targetCtrPercent: this.targetCtrPercent() });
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
