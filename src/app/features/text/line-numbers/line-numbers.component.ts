import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { LINE_NUMBERS_DEFINITION } from './line-numbers.definition';
import { toggleLineNumbers } from './line-numbers.logic';

@Component({
  selector: 'fx-feat-line-numbers',
  standalone: true,
  imports: [AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './line-numbers.component.html',
  styleUrl: './line-numbers.component.scss',
})
export class LineNumbersComponent {
  readonly definition = LINE_NUMBERS_DEFINITION;
  readonly text = signal('Primera línea\nSegunda línea\nTercera línea');
  readonly mode = signal<'add' | 'remove'>('add');
  readonly startAt = signal(1);
  readonly output = computed(() => toggleLineNumbers(this.text(), this.mode(), this.startAt()));
  onInput(e: Event): void { this.text.set((e.target as HTMLTextAreaElement).value); }
  onStart(e: Event): void { const v = Number((e.target as HTMLInputElement).value); if (Number.isFinite(v)) this.startAt.set(Math.max(0, Math.round(v))); }
}
