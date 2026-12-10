import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { TRIM_WHITESPACE_DEFINITION } from './trim-whitespace.definition';
import { trimEachLine } from './trim-whitespace.logic';

@Component({
  selector: 'fx-feat-trim-whitespace',
  standalone: true,
  imports: [AtralumeBadge, AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './trim-whitespace.component.html',
  styleUrl: './trim-whitespace.component.scss',
})
export class TrimWhitespaceComponent {
  readonly definition = TRIM_WHITESPACE_DEFINITION;
  readonly input = signal("   línea con sangría   \n\t\totra línea\t ");
  readonly output = computed(() => trimEachLine(this.input()));
  onInput(e: Event): void { this.input.set((e.target as HTMLTextAreaElement).value); }
}
