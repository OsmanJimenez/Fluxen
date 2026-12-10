import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { SEMVER_CALCULATOR_DEFINITION } from './semver-calculator.definition';
import { computeSemVerOps } from './semver-calculator.logic';
@Component({
  selector: 'fx-semver-calculator',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, AtralumeCopyButton],
  templateUrl: './semver-calculator.component.html',
  styleUrl: './semver-calculator.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SemverCalculatorComponent {
  readonly def = SEMVER_CALCULATOR_DEFINITION;
  readonly v1 = signal('2.4.1');
  readonly v2 = signal('2.10.0-beta.1');
  readonly res = computed(() => computeSemVerOps(this.v1(), this.v2()));
}
