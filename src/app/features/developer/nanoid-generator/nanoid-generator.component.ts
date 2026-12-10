import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { NANOID_GENERATOR_DEFINITION } from './nanoid-generator.definition';
import { DEFAULT_NANO_ALPHABET, generateNanoIds } from './nanoid-generator.logic';
@Component({
  selector: 'fx-nanoid-generator',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, AtralumeButton, AtralumeCopyButton],
  templateUrl: './nanoid-generator.component.html',
  styleUrl: './nanoid-generator.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NanoidGeneratorComponent {
  readonly def = NANOID_GENERATOR_DEFINITION;
  readonly length = signal(21);
  readonly count = signal(5);
  readonly alphabet = signal(DEFAULT_NANO_ALPHABET);
  readonly ids = signal(generateNanoIds(21, 5));
  readonly joined = computed(() => this.ids().join('\n'));
  regenerate() { this.ids.set(generateNanoIds(this.length(), this.count(), this.alphabet())); }
}
