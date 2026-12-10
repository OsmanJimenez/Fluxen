import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { PACE_CALCULATOR_DEFINITION } from './pace-calculator.definition';
import { computeRunningPace } from './pace-calculator.logic';

@Component({
  selector: 'fx-pace-calculator',
  standalone: true,
  imports: [FormsModule, AtralumeCopyButton, FeaturePageShellComponent],
  templateUrl: './pace-calculator.component.html',
  styleUrl: './pace-calculator.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PaceCalculatorComponent {
  readonly def = PACE_CALCULATOR_DEFINITION;
  readonly distanceKm = signal(10);
  readonly minutes = signal(50);
  readonly seconds = signal(0);
  readonly result = computed(() => computeRunningPace(this.distanceKm(), this.minutes(), this.seconds()));
  readonly summaryText = computed(() => `Ritmo: ${this.result().pacePerKm}/km (${this.result().pacePerMile}/mi) | Velocidad: ${this.result().speedKmh.toFixed(2)} km/h`);
}
