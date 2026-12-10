import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { COMMISSION_CALCULATOR_DEFINITION } from './commission-calculator.definition';
import { calculateCommission } from './commission-calculator.logic';

@Component({
  selector: 'fx-feat-commission-calculator',
  standalone: true,
  imports: [AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './commission-calculator.component.html',
  styleUrl: './commission-calculator.component.scss',
})
export class CommissionCalculatorComponent {
  readonly definition = COMMISSION_CALCULATOR_DEFINITION;

  readonly salesAmount = signal(25000);
  readonly commissionRate = signal(8);
  readonly baseSalary = signal(1500);
  readonly bonus = signal(250);

  readonly evaluation = computed(() => {
    try {
      const data = calculateCommission({ salesAmount: this.salesAmount(), commissionRate: this.commissionRate(), baseSalary: this.baseSalary(), bonus: this.bonus() });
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
