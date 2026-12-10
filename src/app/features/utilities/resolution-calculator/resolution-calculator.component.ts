import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { RESOLUTION_CALCULATOR_DEFINITION } from './resolution-calculator.definition';
import { computeResolution } from './resolution-calculator.logic';

@Component({
  selector: 'fx-resolution-calculator',
  standalone: true,
  imports: [FormsModule, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  templateUrl: './resolution-calculator.component.html',
  styleUrl: './resolution-calculator.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ResolutionCalculatorComponent {
  readonly def = RESOLUTION_CALCULATOR_DEFINITION;
  readonly width = signal(2560);
  readonly height = signal(1440);
  readonly diagonalInches = signal(27);
  readonly result = computed(() => computeResolution(this.width(), this.height(), this.diagonalInches()));
}
