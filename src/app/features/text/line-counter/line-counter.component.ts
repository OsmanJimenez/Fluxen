import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { LINE_COUNTER_DEFINITION } from './line-counter.definition';
import { countLinesDetailed } from './line-counter.logic';

@Component({
  selector: 'fx-feat-line-counter',
  standalone: true,
  imports: [FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './line-counter.component.html',
  styleUrl: './line-counter.component.scss',
})
export class LineCounterComponent {
  readonly definition = LINE_COUNTER_DEFINITION;
  readonly text = signal('Línea 1\n\nLínea 3 más larga que las demás\nLínea 4');
  readonly stats = computed(() => countLinesDetailed(this.text()));
  onInput(e: Event): void { this.text.set((e.target as HTMLTextAreaElement).value); }
}
