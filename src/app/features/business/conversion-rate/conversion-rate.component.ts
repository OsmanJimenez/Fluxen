import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { CONVERSION_RATE_DEFINITION } from './conversion-rate.definition';
import { calculateConversionRate } from './conversion-rate.logic';

@Component({
  selector: 'fx-feat-conversion-rate',
  standalone: true,
  imports: [AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './conversion-rate.component.html',
  styleUrl: './conversion-rate.component.scss',
})
export class ConversionRateComponent {
  readonly definition = CONVERSION_RATE_DEFINITION;

  readonly conversions = signal(145);
  readonly visitors = signal(4200);
  readonly projectedVisitors = signal(10000);

  readonly evaluation = computed(() => {
    try {
      const data = calculateConversionRate({ conversions: this.conversions(), visitors: this.visitors(), projectedVisitors: this.projectedVisitors() });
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
