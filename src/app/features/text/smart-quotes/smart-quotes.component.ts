import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { SMART_QUOTES_DEFINITION } from './smart-quotes.definition';
import { convertSmartQuotesToStraight } from './smart-quotes.logic';

@Component({
  selector: 'fx-feat-smart-quotes',
  standalone: true,
  imports: [AtralumeBadge, AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './smart-quotes.component.html',
  styleUrl: './smart-quotes.component.scss',
})
export class SmartQuotesComponent {
  readonly definition = SMART_QUOTES_DEFINITION;
  readonly input = signal("“Hola” — dijo ‘Ana’…");
  readonly output = computed(() => convertSmartQuotesToStraight(this.input()));
  onInput(e: Event): void { this.input.set((e.target as HTMLTextAreaElement).value); }
}
