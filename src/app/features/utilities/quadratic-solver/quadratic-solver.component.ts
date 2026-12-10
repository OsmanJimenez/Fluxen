import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { QUADRATIC_SOLVER_DEFINITION } from './quadratic-solver.definition';
import { solveQuadratic } from './quadratic-solver.logic';

@Component({
  selector: 'fx-quadratic-solver',
  standalone: true,
  imports: [FormsModule, AtralumeCopyButton, FeaturePageShellComponent],
  templateUrl: './quadratic-solver.component.html',
  styleUrl: './quadratic-solver.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class QuadraticSolverComponent {
  readonly def = QUADRATIC_SOLVER_DEFINITION;
  readonly a = signal(1);
  readonly b = signal(-5);
  readonly c = signal(6);
  readonly result = computed(() => solveQuadratic(this.a(), this.b(), this.c()));
  readonly summaryText = computed(() => `x₁ = ${this.result().x1} | x₂ = ${this.result().x2} | Δ = ${this.result().discriminant}`);
}
