import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { SIMPLE_INTEREST_DEFINITION } from './simple-interest.definition';
import { computeSimpleInterest } from './simple-interest.logic';

@Component({
  selector: 'fx-simple-interest',
  standalone: true,
  imports: [FormsModule, AtralumeCopyButton, FeaturePageShellComponent],
  templateUrl: './simple-interest.component.html',
  styleUrl: './simple-interest.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SimpleInterestComponent {
  readonly def = SIMPLE_INTEREST_DEFINITION;
  readonly principal = signal(5000);
  readonly ratePct = signal(6);
  readonly years = signal(3);
  readonly result = computed(() => computeSimpleInterest(this.principal(), this.ratePct(), this.years()));
  readonly summaryText = computed(() => `Interés: ${this.result().interest.toFixed(2)} | Total: ${this.result().total.toFixed(2)}`);
}
