import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { CLAMP_GENERATOR_DEFINITION } from './clamp-generator.definition';
import { buildCssClamp } from './clamp-generator.logic';
@Component({
  selector: 'fx-clamp-generator',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, AtralumeCopyButton],
  templateUrl: './clamp-generator.component.html',
  styleUrl: './clamp-generator.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ClampGeneratorComponent {
  readonly def = CLAMP_GENERATOR_DEFINITION;
  readonly minPx = signal(16); readonly maxPx = signal(32);
  readonly minVw = signal(375); readonly maxVw = signal(1440);
  readonly css = computed(() => buildCssClamp(this.minPx(), this.maxPx(), this.minVw(), this.maxVw()));
}
