import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { CAGR_CALCULATOR_DEFINITION } from './cagr-calculator.definition';
import { computeCagr } from './cagr-calculator.logic';

@Component({
  selector: 'fx-cagr-calculator',
  standalone: true,
  imports: [FormsModule, AtralumeCopyButton, FeaturePageShellComponent],
  templateUrl: './cagr-calculator.component.html',
  styleUrl: './cagr-calculator.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CagrCalculatorComponent {
  readonly def = CAGR_CALCULATOR_DEFINITION;
  readonly startVal = signal(10000);
  readonly endVal = signal(18500);
  readonly years = signal(5);
  readonly result = computed(() => computeCagr(this.startVal(), this.endVal(), this.years()));
  readonly summaryText = computed(() => `CAGR: ${this.result().cagrPct.toFixed(2)}% | Crecimiento total: ${this.result().totalGrowthPct.toFixed(2)}%`);
}
