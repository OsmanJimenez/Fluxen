import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { CURSIVE_TEXT_GENERATOR_DEFINITION } from './cursive-text-generator.definition';
import { toCursiveUnicode } from './cursive-text-generator.logic';

@Component({
  selector: 'fx-feat-cursive-text-generator',
  standalone: true,
  imports: [AtralumeBadge, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './cursive-text-generator.component.html',
  styleUrl: './cursive-text-generator.component.scss',
})
export class CursiveTextGeneratorComponent {
  readonly definition = CURSIVE_TEXT_GENERATOR_DEFINITION;
  readonly input = signal("Fluxen Script Style");
  readonly output = computed(() => toCursiveUnicode(this.input()));
  onInput(e: Event): void { this.input.set((e.target as HTMLTextAreaElement).value); }
  clear(): void { this.input.set(''); }
}
