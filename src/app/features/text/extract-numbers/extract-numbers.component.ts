import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { EXTRACT_NUMBERS_DEFINITION } from './extract-numbers.definition';
import { extractMatches } from './extract-numbers.logic';

@Component({
  selector: 'fx-feat-extract-numbers',
  standalone: true,
  imports: [AtralumeBadge, AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './extract-numbers.component.html',
  styleUrl: './extract-numbers.component.scss',
})
export class ExtractNumbersComponent {
  readonly definition = EXTRACT_NUMBERS_DEFINITION;
  readonly input = signal("Factura #1042 por $249.95 con descuento de -15.5% en 3 cuotas.");
  readonly deduplicate = signal(true);
  readonly items = computed(() => extractMatches(this.input(), this.deduplicate()));
  readonly joined = computed(() => this.items().join('\n'));
  onInput(e: Event): void { this.input.set((e.target as HTMLTextAreaElement).value); }
}
