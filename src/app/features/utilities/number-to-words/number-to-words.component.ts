import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { NUMBER_TO_WORDS_DEFINITION } from './number-to-words.definition';
import { convertNumberToWords } from './number-to-words.logic';

@Component({
  selector: 'fx-number-to-words',
  standalone: true,
  imports: [FormsModule, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  templateUrl: './number-to-words.component.html',
  styleUrl: './number-to-words.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NumberToWordsComponent {
  readonly def = NUMBER_TO_WORDS_DEFINITION;
  readonly num = signal(1234567.89);
  readonly words = computed(() => convertNumberToWords(this.num()));
}
