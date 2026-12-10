import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { EXTRACT_PHONE_NUMBERS_DEFINITION } from './extract-phone-numbers.definition';
import { extractMatches } from './extract-phone-numbers.logic';

@Component({
  selector: 'fx-feat-extract-phone-numbers',
  standalone: true,
  imports: [AtralumeBadge, AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './extract-phone-numbers.component.html',
  styleUrl: './extract-phone-numbers.component.scss',
})
export class ExtractPhoneNumbersComponent {
  readonly definition = EXTRACT_PHONE_NUMBERS_DEFINITION;
  readonly input = signal("Oficina: +34 612-345-678 o (555) 234-5678.");
  readonly deduplicate = signal(true);
  readonly items = computed(() => extractMatches(this.input(), this.deduplicate()));
  readonly joined = computed(() => this.items().join('\n'));
  onInput(e: Event): void { this.input.set((e.target as HTMLTextAreaElement).value); }
}
