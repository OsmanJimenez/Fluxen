import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { DURATION_CALCULATOR_DEFINITION } from './duration-calculator.definition';
import { sumDurations } from './duration-calculator.logic';

@Component({
  selector: 'fx-duration-calculator',
  standalone: true,
  imports: [FormsModule, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  templateUrl: './duration-calculator.component.html',
  styleUrl: './duration-calculator.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DurationCalculatorComponent {
  readonly def = DURATION_CALCULATOR_DEFINITION;
  readonly raw = signal('1h 30m\n2:20:15\n45m 30s');
  readonly result = computed(() => sumDurations(this.raw()));
}
