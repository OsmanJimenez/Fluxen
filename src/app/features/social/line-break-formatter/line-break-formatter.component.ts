import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { LINE_BREAK_FORMATTER_DEFINITION } from './line-break-formatter.definition';
import { formatSocialLineBreaks, InvisibleCharMode } from './line-break-formatter.logic';

const SAMPLE_POST = `Primer párrafo con gancho visual.

Segundo párrafo separado por una línea en blanco real.

Tercer párrafo listo para pegar en Instagram o LinkedIn.`;

@Component({
  selector: 'fx-feat-line-break-formatter',
  standalone: true,
  imports: [AtralumeBadge, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './line-break-formatter.component.html',
  styleUrl: './line-break-formatter.component.scss',
})
export class LineBreakFormatterComponent {
  readonly definition = LINE_BREAK_FORMATTER_DEFINITION;

  readonly source = signal(SAMPLE_POST);
  readonly mode = signal<InvisibleCharMode>('braille');

  readonly result = computed(() => formatSocialLineBreaks(this.source(), this.mode()));

  onSourceInput(event: Event): void {
    this.source.set((event.target as HTMLTextAreaElement).value);
  }

  onModeChange(event: Event): void {
    this.mode.set((event.target as HTMLSelectElement).value as InvisibleCharMode);
  }

  clear(): void {
    this.source.set('');
  }
}
