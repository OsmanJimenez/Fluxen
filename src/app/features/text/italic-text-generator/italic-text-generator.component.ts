import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { ITALIC_TEXT_GENERATOR_DEFINITION } from './italic-text-generator.definition';
import { toItalicUnicode } from './italic-text-generator.logic';

@Component({
  selector: 'fx-feat-italic-text-generator',
  standalone: true,
  imports: [AtralumeBadge, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './italic-text-generator.component.html',
  styleUrl: './italic-text-generator.component.scss',
})
export class ItalicTextGeneratorComponent {
  readonly definition = ITALIC_TEXT_GENERATOR_DEFINITION;
  readonly input = signal("Fluxen — Cursiva Unicode");
  readonly output = computed(() => toItalicUnicode(this.input()));
  onInput(e: Event): void { this.input.set((e.target as HTMLTextAreaElement).value); }
  clear(): void { this.input.set(''); }
}
