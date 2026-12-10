import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { EXTRACT_HASHTAGS_DEFINITION } from './extract-hashtags.definition';
import { extractMatches } from './extract-hashtags.logic';

@Component({
  selector: 'fx-feat-extract-hashtags',
  standalone: true,
  imports: [AtralumeBadge, AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './extract-hashtags.component.html',
  styleUrl: './extract-hashtags.component.scss',
})
export class ExtractHashtagsComponent {
  readonly definition = EXTRACT_HASHTAGS_DEFINITION;
  readonly input = signal("Publicación sobre #Angular #PWA y #OpenSource (#angular repetido).");
  readonly deduplicate = signal(true);
  readonly items = computed(() => extractMatches(this.input(), this.deduplicate()));
  readonly joined = computed(() => this.items().join('\n'));
  onInput(e: Event): void { this.input.set((e.target as HTMLTextAreaElement).value); }
}
