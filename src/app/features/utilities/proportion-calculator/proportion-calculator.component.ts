import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { PROPORTION_CALCULATOR_DEFINITION } from './proportion-calculator.definition';
import { solveProportion } from './proportion-calculator.logic';

@Component({
  selector: 'fx-proportion-calculator',
  standalone: true,
  imports: [FormsModule, AtralumeCopyButton, FeaturePageShellComponent],
  templateUrl: './proportion-calculator.component.html',
  styleUrl: './proportion-calculator.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProportionCalculatorComponent {
  readonly def = PROPORTION_CALCULATOR_DEFINITION;
  readonly a = signal(4);
  readonly b = signal(6);
  readonly c = signal(10);
  readonly result = computed(() => solveProportion(this.a(), this.b(), this.c()));
  readonly summaryText = computed(() => `${this.a()} : ${this.b()} = ${this.c()} : ${this.result().x.toFixed(4)}`);
}
