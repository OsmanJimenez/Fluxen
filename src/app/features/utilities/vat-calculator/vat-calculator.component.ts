import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { VAT_CALCULATOR_DEFINITION } from './vat-calculator.definition';
import { computeVat } from './vat-calculator.logic';

@Component({
  selector: 'fx-vat-calculator',
  standalone: true,
  imports: [FormsModule, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  templateUrl: './vat-calculator.component.html',
  styleUrl: './vat-calculator.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class VatCalculatorComponent {
  readonly def = VAT_CALCULATOR_DEFINITION;
  readonly mode = signal<'add' | 'remove'>('add');
  readonly amount = signal(100);
  readonly ratePct = signal(19);
  readonly result = computed(() => computeVat(this.mode(), this.amount(), this.ratePct()));
}
