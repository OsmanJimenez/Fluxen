import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { RANDOM_STRING_DEFINITION } from './random-string.definition';
import { generateRandomStrings } from './random-string.logic';
@Component({
  selector: 'fx-random-string',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, AtralumeButton, AtralumeCopyButton],
  templateUrl: './random-string.component.html',
  styleUrl: './random-string.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RandomStringComponent {
  readonly def = RANDOM_STRING_DEFINITION;
  readonly length = signal(24);
  readonly count = signal(5);
  readonly charset = signal('ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789');
  readonly items = signal(generateRandomStrings(24, 5, 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'));
  readonly joined = computed(() => this.items().join('\n'));
  regenerate() { this.items.set(generateRandomStrings(this.length(), this.count(), this.charset())); }
}
