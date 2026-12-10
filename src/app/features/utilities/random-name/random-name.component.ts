import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { RANDOM_NAME_DEFINITION } from './random-name.definition';
import { generateRandomNames } from './random-name.logic';
@Component({
  selector: 'fx-random-name',
  standalone: true,
  imports: [FormsModule, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  templateUrl: './random-name.component.html',
  styleUrl: './random-name.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RandomNameComponent {
  readonly def = RANDOM_NAME_DEFINITION;
  readonly count = signal(8);
  readonly items = signal(generateRandomNames(8));
  readonly copyText = computed(() => this.items().map((i) => `${i.fullName} (@${i.username})`).join('\n'));
  regenerate() { this.items.set(generateRandomNames(this.count())); }
}
