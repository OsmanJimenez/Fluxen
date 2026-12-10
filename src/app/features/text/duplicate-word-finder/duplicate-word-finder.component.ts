import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { DUPLICATE_WORD_FINDER_DEFINITION } from './duplicate-word-finder.definition';
import { findDuplicateWords } from './duplicate-word-finder.logic';

@Component({
  selector: 'fx-feat-duplicate-word-finder',
  standalone: true,
  imports: [AtralumeBadge, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './duplicate-word-finder.component.html',
  styleUrl: './duplicate-word-finder.component.scss',
})
export class DuplicateWordFinderComponent {
  readonly definition = DUPLICATE_WORD_FINDER_DEFINITION;
  readonly text = signal('El texto texto tiene palabras repetidas. Este texto ayuda a pulir el texto final.');
  readonly report = computed(() => findDuplicateWords(this.text()));
  onInput(e: Event): void { this.text.set((e.target as HTMLTextAreaElement).value); }
}
