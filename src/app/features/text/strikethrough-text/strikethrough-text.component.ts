import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { STRIKETHROUGH_TEXT_DEFINITION } from './strikethrough-text.definition';
import { toStrikethroughUnicode } from './strikethrough-text.logic';

@Component({
  selector: 'fx-feat-strikethrough-text',
  standalone: true,
  imports: [AtralumeBadge, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './strikethrough-text.component.html',
  styleUrl: './strikethrough-text.component.scss',
})
export class StrikethroughTextComponent {
  readonly definition = STRIKETHROUGH_TEXT_DEFINITION;
  readonly input = signal("Texto tachado Unicode");
  readonly output = computed(() => toStrikethroughUnicode(this.input()));
  onInput(e: Event): void { this.input.set((e.target as HTMLTextAreaElement).value); }
  clear(): void { this.input.set(''); }
}
