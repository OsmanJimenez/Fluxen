import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { EXTRACT_URLS_DEFINITION } from './extract-urls.definition';
import { extractMatches } from './extract-urls.logic';

@Component({
  selector: 'fx-feat-extract-urls',
  standalone: true,
  imports: [AtralumeBadge, AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './extract-urls.component.html',
  styleUrl: './extract-urls.component.scss',
})
export class ExtractUrlsComponent {
  readonly definition = EXTRACT_URLS_DEFINITION;
  readonly input = signal("Visita https://osmanjimenez.github.io/Fluxen/ y https://atralume.osmanjimenez.dev/.");
  readonly deduplicate = signal(true);
  readonly items = computed(() => extractMatches(this.input(), this.deduplicate()));
  readonly joined = computed(() => this.items().join('\n'));
  onInput(e: Event): void { this.input.set((e.target as HTMLTextAreaElement).value); }
}
