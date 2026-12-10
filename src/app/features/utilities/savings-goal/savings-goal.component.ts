import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { SAVINGS_GOAL_DEFINITION } from './savings-goal.definition';
import { computeSavingsGoal } from './savings-goal.logic';

@Component({
  selector: 'fx-savings-goal',
  standalone: true,
  imports: [FormsModule, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  templateUrl: './savings-goal.component.html',
  styleUrl: './savings-goal.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SavingsGoalComponent {
  readonly def = SAVINGS_GOAL_DEFINITION;
  readonly goal = signal(25000);
  readonly current = signal(3000);
  readonly monthly = signal(500);
  readonly annualRate = signal(5);
  readonly result = computed(() => computeSavingsGoal(this.goal(), this.current(), this.monthly(), this.annualRate()));
}
