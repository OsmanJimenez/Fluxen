import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { PERCENTAGE_CHANGE_DEFINITION } from './percentage-change.definition';
import { computePercentageChange } from './percentage-change.logic';

@Component({
  selector: 'fx-percentage-change',
  standalone: true,
  imports: [FormsModule, AtralumeCopyButton, FeaturePageShellComponent],
  templateUrl: './percentage-change.component.html',
  styleUrl: './percentage-change.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PercentageChangeComponent {
  readonly def = PERCENTAGE_CHANGE_DEFINITION;
  readonly oldVal = signal(120);
  readonly newVal = signal(156);
  readonly result = computed(() => computePercentageChange(this.oldVal(), this.newVal()));
  readonly summaryText = computed(() => `Cambio: ${this.result().pctChange.toFixed(2)}% (${this.result().direction}) | Diferencia: ${this.result().diff}`);
}
