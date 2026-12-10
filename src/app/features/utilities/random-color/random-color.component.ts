import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { RANDOM_COLOR_DEFINITION } from './random-color.definition';
import { generateRandomColors } from './random-color.logic';
@Component({
  selector: 'fx-random-color',
  standalone: true,
  imports: [FormsModule, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  templateUrl: './random-color.component.html',
  styleUrl: './random-color.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RandomColorComponent {
  readonly def = RANDOM_COLOR_DEFINITION;
  readonly count = signal(6);
  readonly colors = signal(generateRandomColors(6));
  regenerate() { this.colors.set(generateRandomColors(this.count())); }
}
