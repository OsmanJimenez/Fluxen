import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { TIME_CALCULATOR_DEFINITION } from './time-calculator.definition';
import { computeTimeArithmetic } from './time-calculator.logic';

@Component({
  selector: 'fx-time-calculator',
  standalone: true,
  imports: [FormsModule, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  templateUrl: './time-calculator.component.html',
  styleUrl: './time-calculator.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TimeCalculatorComponent {
  readonly def = TIME_CALCULATOR_DEFINITION;
  readonly h1 = signal(2); readonly m1 = signal(45); readonly s1 = signal(30);
  readonly op = signal<'+' | '-'>('+');
  readonly h2 = signal(1); readonly m2 = signal(30); readonly s2 = signal(45);
  readonly result = computed(() => computeTimeArithmetic(this.h1(), this.m1(), this.s1(), this.op(), this.h2(), this.m2(), this.s2()));
}
