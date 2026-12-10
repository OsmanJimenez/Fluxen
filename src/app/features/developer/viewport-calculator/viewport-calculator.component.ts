import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { VIEWPORT_CALCULATOR_DEFINITION } from './viewport-calculator.definition';
import { computeViewportUnits } from './viewport-calculator.logic';
@Component({
  selector: 'fx-viewport-calculator',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent],
  templateUrl: './viewport-calculator.component.html',
  styleUrl: './viewport-calculator.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ViewportCalculatorComponent {
  readonly def = VIEWPORT_CALCULATOR_DEFINITION;
  readonly px = signal(144); readonly width = signal(1440); readonly height = signal(900);
  readonly res = computed(() => computeViewportUnits(this.px(), this.width(), this.height()));
}
