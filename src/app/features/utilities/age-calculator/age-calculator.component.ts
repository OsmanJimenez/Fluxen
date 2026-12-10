import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { AGE_CALCULATOR_DEFINITION } from './age-calculator.definition';
import { computeExactAge } from './age-calculator.logic';

@Component({
  selector: 'fx-age-calculator',
  standalone: true,
  imports: [FormsModule, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  templateUrl: './age-calculator.component.html',
  styleUrl: './age-calculator.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AgeCalculatorComponent {
  readonly def = AGE_CALCULATOR_DEFINITION;
  readonly birthDate = signal('1995-06-15');
  readonly refDate = signal(new Date().toISOString().slice(0, 10));
  readonly result = computed(() => computeExactAge(this.birthDate(), this.refDate()));
}
