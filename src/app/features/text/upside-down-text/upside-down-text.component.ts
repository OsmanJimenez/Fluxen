import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { UPSIDE_DOWN_TEXT_DEFINITION } from './upside-down-text.definition';
import { toUpsideDownUnicode } from './upside-down-text.logic';

@Component({
  selector: 'fx-feat-upside-down-text',
  standalone: true,
  imports: [AtralumeBadge, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './upside-down-text.component.html',
  styleUrl: './upside-down-text.component.scss',
})
export class UpsideDownTextComponent {
  readonly definition = UPSIDE_DOWN_TEXT_DEFINITION;
  readonly input = signal("hello world!");
  readonly output = computed(() => toUpsideDownUnicode(this.input()));
  onInput(e: Event): void { this.input.set((e.target as HTMLTextAreaElement).value); }
  clear(): void { this.input.set(''); }
}
