import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { LOREM_IPSUM_DEFINITION } from './lorem-ipsum.definition';
import { generateLoremIpsum } from './lorem-ipsum.logic';

@Component({
  selector: 'fx-feat-lorem-ipsum',
  standalone: true,
  imports: [AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './lorem-ipsum.component.html',
  styleUrl: './lorem-ipsum.component.scss',
})
export class LoremIpsumComponent {
  readonly definition = LOREM_IPSUM_DEFINITION;
  readonly unit = signal<'paragraphs' | 'sentences' | 'words'>('paragraphs');
  readonly count = signal(3);
  readonly output = computed(() => generateLoremIpsum(this.unit(), this.count()));
  onCount(e: Event): void { const v = Number((e.target as HTMLInputElement).value); if (Number.isFinite(v)) this.count.set(Math.max(1, Math.min(200, Math.round(v)))); }
}
