import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { AMOUNT_IN_WORDS_DEFINITION } from './amount-in-words.definition';
import { convertAmountToCheque } from './amount-in-words.logic';

@Component({
  selector: 'fx-amount-in-words',
  standalone: true,
  imports: [FormsModule, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  templateUrl: './amount-in-words.component.html',
  styleUrl: './amount-in-words.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AmountInWordsComponent {
  readonly def = AMOUNT_IN_WORDS_DEFINITION;
  readonly amount = signal(1245.5);
  readonly currency = signal('dollars');
  readonly text = computed(() => convertAmountToCheque(this.amount(), this.currency()));
}
