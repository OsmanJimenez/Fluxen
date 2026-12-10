import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { TEXT_CLEANER_DEFINITION } from './text-cleaner.definition';
import { cleanPlainText } from './text-cleaner.logic';

@Component({
  selector: 'fx-feat-text-cleaner',
  standalone: true,
  imports: [AtralumeBadge, AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './text-cleaner.component.html',
  styleUrl: './text-cleaner.component.scss',
})
export class TextCleanerComponent {
  readonly definition = TEXT_CLEANER_DEFINITION;
  readonly input = signal("  “Hola”   mundo\t\t!\n\n\n   Segunda   línea con espacios   ");
  readonly output = computed(() => cleanPlainText(this.input()));
  onInput(e: Event): void { this.input.set((e.target as HTMLTextAreaElement).value); }
}
