import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { BUBBLE_TEXT_DEFINITION } from './bubble-text.definition';
import { toBubbleUnicode } from './bubble-text.logic';

@Component({
  selector: 'fx-feat-bubble-text',
  standalone: true,
  imports: [AtralumeBadge, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './bubble-text.component.html',
  styleUrl: './bubble-text.component.scss',
})
export class BubbleTextComponent {
  readonly definition = BUBBLE_TEXT_DEFINITION;
  readonly input = signal("Fluxen Bubbles");
  readonly output = computed(() => toBubbleUnicode(this.input()));
  onInput(e: Event): void { this.input.set((e.target as HTMLTextAreaElement).value); }
  clear(): void { this.input.set(''); }
}
