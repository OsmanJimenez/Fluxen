import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { GCD_LCM_DEFINITION } from './gcd-lcm.definition';
import { computeGcdLcm } from './gcd-lcm.logic';

@Component({
  selector: 'fx-gcd-lcm',
  standalone: true,
  imports: [FormsModule, AtralumeCopyButton, FeaturePageShellComponent],
  templateUrl: './gcd-lcm.component.html',
  styleUrl: './gcd-lcm.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GcdLcmComponent {
  readonly def = GCD_LCM_DEFINITION;
  readonly raw = signal('48, 180, 72');
  readonly result = computed(() => computeGcdLcm(this.raw()));
  readonly summaryText = computed(() => `MCD (GCD): ${this.result().gcd} | MCM (LCM): ${this.result().lcm}`);
}
