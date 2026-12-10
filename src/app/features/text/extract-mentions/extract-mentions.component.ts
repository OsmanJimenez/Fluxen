import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { EXTRACT_MENTIONS_DEFINITION } from './extract-mentions.definition';
import { extractMatches } from './extract-mentions.logic';

@Component({
  selector: 'fx-feat-extract-mentions',
  standalone: true,
  imports: [AtralumeBadge, AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './extract-mentions.component.html',
  styleUrl: './extract-mentions.component.scss',
})
export class ExtractMentionsComponent {
  readonly definition = EXTRACT_MENTIONS_DEFINITION;
  readonly input = signal("Gracias @osman y @angular_dev por revisar el PR.");
  readonly deduplicate = signal(true);
  readonly items = computed(() => extractMatches(this.input(), this.deduplicate()));
  readonly joined = computed(() => this.items().join('\n'));
  onInput(e: Event): void { this.input.set((e.target as HTMLTextAreaElement).value); }
}
