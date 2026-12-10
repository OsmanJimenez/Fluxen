import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { SMALL_CAPS_TEXT_DEFINITION } from './small-caps-text.definition';
import { toSmallCapsUnicode } from './small-caps-text.logic';

@Component({
  selector: 'fx-feat-small-caps-text',
  standalone: true,
  imports: [AtralumeBadge, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './small-caps-text.component.html',
  styleUrl: './small-caps-text.component.scss',
})
export class SmallCapsTextComponent {
  readonly definition = SMALL_CAPS_TEXT_DEFINITION;
  readonly input = signal("Fluxen Small Caps");
  readonly output = computed(() => toSmallCapsUnicode(this.input()));
  onInput(e: Event): void { this.input.set((e.target as HTMLTextAreaElement).value); }
  clear(): void { this.input.set(''); }
}
