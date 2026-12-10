import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { DISCOUNT_CALCULATOR_DEFINITION } from './discount-calculator.definition';
import { computeDiscount } from './discount-calculator.logic';

@Component({
  selector: 'fx-discount-calculator',
  standalone: true,
  imports: [FormsModule, AtralumeCopyButton, FeaturePageShellComponent],
  templateUrl: './discount-calculator.component.html',
  styleUrl: './discount-calculator.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DiscountCalculatorComponent {
  readonly def = DISCOUNT_CALCULATOR_DEFINITION;
  readonly price = signal(120);
  readonly discount1 = signal(25);
  readonly discount2 = signal(10);
  readonly result = computed(() => computeDiscount(this.price(), this.discount1(), this.discount2()));
  readonly summaryText = computed(() => `Precio final: ${this.result().finalPrice.toFixed(2)} | Ahorro: ${this.result().savings.toFixed(2)} (${this.result().effectivePct.toFixed(2)}%)`);
}
