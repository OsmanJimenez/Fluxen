import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { RATIO_CALCULATOR_DEFINITION } from './ratio-calculator.definition';
import { simplifyRatio } from './ratio-calculator.logic';

@Component({
  selector: 'fx-ratio-calculator',
  standalone: true,
  imports: [FormsModule, AtralumeCopyButton, FeaturePageShellComponent],
  templateUrl: './ratio-calculator.component.html',
  styleUrl: './ratio-calculator.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RatioCalculatorComponent {
  readonly def = RATIO_CALCULATOR_DEFINITION;
  readonly a = signal(1920);
  readonly b = signal(1080);
  readonly result = computed(() => simplifyRatio(this.a(), this.b()));
  readonly summaryText = computed(() => `${this.result().simplified} (${this.result().pctA.toFixed(1)}% / ${this.result().pctB.toFixed(1)}%)`);
}
