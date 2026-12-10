import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { FANCY_TO_PLAIN_TEXT_DEFINITION } from './fancy-to-plain-text.definition';
import { convertFancyToPlain } from './fancy-to-plain-text.logic';

@Component({
  selector: 'fx-feat-fancy-to-plain-text',
  standalone: true,
  imports: [AtralumeBadge, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './fancy-to-plain-text.component.html',
  styleUrl: './fancy-to-plain-text.component.scss',
})
export class FancyToPlainTextComponent {
  readonly definition = FANCY_TO_PLAIN_TEXT_DEFINITION;
  readonly input = signal("𝐅𝐥𝐮𝐱𝐞𝐧 Ⓐⓑ Hᴇʟʟᴏ a̶b̶");
  readonly output = computed(() => convertFancyToPlain(this.input()));
  onInput(e: Event): void { this.input.set((e.target as HTMLTextAreaElement).value); }
  clear(): void { this.input.set(''); }
}
