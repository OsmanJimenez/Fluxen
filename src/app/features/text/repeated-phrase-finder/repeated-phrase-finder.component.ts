import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { REPEATED_PHRASE_FINDER_DEFINITION } from './repeated-phrase-finder.definition';
import { findRepeatedPhrases } from './repeated-phrase-finder.logic';

@Component({
  selector: 'fx-feat-repeated-phrase-finder',
  standalone: true,
  imports: [FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './repeated-phrase-finder.component.html',
  styleUrl: './repeated-phrase-finder.component.scss',
})
export class RepeatedPhraseFinderComponent {
  readonly definition = REPEATED_PHRASE_FINDER_DEFINITION;
  readonly text = signal('En el navegador local todo corre rápido. En el navegador local no subes archivos.');
  readonly nGram = signal(3);
  readonly phrases = computed(() => findRepeatedPhrases(this.text(), this.nGram()));
  onInput(e: Event): void { this.text.set((e.target as HTMLTextAreaElement).value); }
  onN(e: Event): void { const v = Number((e.target as HTMLInputElement).value); if (Number.isFinite(v)) this.nGram.set(v); }
}
