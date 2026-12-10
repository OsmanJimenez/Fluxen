import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { PARAGRAPH_COUNTER_DEFINITION } from './paragraph-counter.definition';
import { countParagraphsDetailed } from './paragraph-counter.logic';

@Component({
  selector: 'fx-feat-paragraph-counter',
  standalone: true,
  imports: [FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './paragraph-counter.component.html',
  styleUrl: './paragraph-counter.component.scss',
})
export class ParagraphCounterComponent {
  readonly definition = PARAGRAPH_COUNTER_DEFINITION;
  readonly text = signal('Primer párrafo corto.\n\nSegundo párrafo con un poco más de texto para calcular el promedio.');
  readonly stats = computed(() => countParagraphsDetailed(this.text()));
  onInput(e: Event): void { this.text.set((e.target as HTMLTextAreaElement).value); }
}
