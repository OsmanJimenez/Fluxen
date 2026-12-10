import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { CHMOD_CALCULATOR_DEFINITION } from './chmod-calculator.definition';
import { computeChmod } from './chmod-calculator.logic';
@Component({
  selector: 'fx-chmod-calculator',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, AtralumeCopyButton],
  templateUrl: './chmod-calculator.component.html',
  styleUrl: './chmod-calculator.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ChmodCalculatorComponent {
  readonly def = CHMOD_CALCULATOR_DEFINITION;
  readonly owner = signal(7);
  readonly group = signal(5);
  readonly others = signal(5);
  readonly res = computed(() => computeChmod(this.owner(), this.group(), this.others()));
  hasBit(val: number, bit: number): boolean {
    return (val & bit) !== 0;
  }
  toggle(who: 'owner' | 'group' | 'others', bit: number) {
    const sig = who === 'owner' ? this.owner : who === 'group' ? this.group : this.others;
    sig.update((v) => v ^ bit);
  }
}
