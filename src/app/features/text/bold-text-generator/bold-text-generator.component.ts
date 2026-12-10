import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { BOLD_TEXT_GENERATOR_DEFINITION } from './bold-text-generator.definition';
import { toBoldUnicode } from './bold-text-generator.logic';

@Component({
  selector: 'fx-feat-bold-text-generator',
  standalone: true,
  imports: [AtralumeBadge, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './bold-text-generator.component.html',
  styleUrl: './bold-text-generator.component.scss',
})
export class BoldTextGeneratorComponent {
  readonly definition = BOLD_TEXT_GENERATOR_DEFINITION;
  readonly input = signal("Fluxen 2026 — Negrita Unicode");
  readonly output = computed(() => toBoldUnicode(this.input()));
  onInput(e: Event): void { this.input.set((e.target as HTMLTextAreaElement).value); }
  clear(): void { this.input.set(''); }
}
