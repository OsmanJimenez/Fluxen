import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { GOLDEN_RATIO_DEFINITION } from './golden-ratio.definition';
import { computeGoldenScale } from './golden-ratio.logic';
@Component({
  selector: 'fx-golden-ratio',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, AtralumeCopyButton],
  templateUrl: './golden-ratio.component.html',
  styleUrl: './golden-ratio.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GoldenRatioComponent {
  readonly def = GOLDEN_RATIO_DEFINITION;
  readonly base = signal(16);
  readonly res = computed(() => computeGoldenScale(this.base()));
}
