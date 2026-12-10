import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { RULE_OF_72_DEFINITION } from './rule-of-72.definition';
import { computeRuleOf72 } from './rule-of-72.logic';

@Component({
  selector: 'fx-rule-of-72',
  standalone: true,
  imports: [FormsModule, AtralumeCopyButton, FeaturePageShellComponent],
  templateUrl: './rule-of-72.component.html',
  styleUrl: './rule-of-72.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RuleOf72Component {
  readonly def = RULE_OF_72_DEFINITION;
  readonly ratePct = signal(8);
  readonly result = computed(() => computeRuleOf72(this.ratePct()));
  readonly summaryText = computed(() => `Regla del 72: ${this.result().approxYears.toFixed(2)} años | Exacto: ${this.result().exactYears.toFixed(2)} años`);
}
