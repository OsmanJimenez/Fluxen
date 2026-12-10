import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { HASHTAG_FORMATTER_DEFINITION } from './hashtag-formatter.definition';
import { formatHashtags, HashtagCaseStyle } from './hashtag-formatter.logic';

const SAMPLE_INPUT = `diseño web, angular signals, herramientas digitales
Diseño Web
privacidad local, open source, productividad`;

@Component({
  selector: 'fx-feat-hashtag-formatter',
  standalone: true,
  imports: [AtralumeBadge, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './hashtag-formatter.component.html',
  styleUrl: './hashtag-formatter.component.scss',
})
export class HashtagFormatterComponent {
  readonly definition = HASHTAG_FORMATTER_DEFINITION;

  readonly source = signal(SAMPLE_INPUT);
  readonly caseStyle = signal<HashtagCaseStyle>('camel');
  readonly stripAccents = signal(true);
  readonly deduplicate = signal(true);
  readonly maxTags = signal(30);

  readonly result = computed(() =>
    formatHashtags(this.source(), {
      caseStyle: this.caseStyle(),
      stripAccents: this.stripAccents(),
      deduplicate: this.deduplicate(),
      maxTags: this.maxTags(),
    }),
  );

  onSourceInput(event: Event): void {
    this.source.set((event.target as HTMLTextAreaElement).value);
  }

  onCaseChange(event: Event): void {
    this.caseStyle.set((event.target as HTMLSelectElement).value as HashtagCaseStyle);
  }

  onMaxTagsChange(event: Event): void {
    const val = Number((event.target as HTMLInputElement).value);
    if (Number.isFinite(val)) this.maxTags.set(Math.max(1, Math.min(50, Math.round(val))));
  }

  clear(): void {
    this.source.set('');
  }
}
