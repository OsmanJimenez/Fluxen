import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { GRID_CALCULATOR_DEFINITION } from './grid-calculator.definition';
import { snapToGrid } from './grid-calculator.logic';
@Component({
  selector: 'fx-grid-calculator',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent],
  templateUrl: './grid-calculator.component.html',
  styleUrl: './grid-calculator.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GridCalculatorComponent {
  readonly def = GRID_CALCULATOR_DEFINITION;
  readonly value = signal(37); readonly grid = signal(8);
  readonly res = computed(() => snapToGrid(this.value(), this.grid()));
}
