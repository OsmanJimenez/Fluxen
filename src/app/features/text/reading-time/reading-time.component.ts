import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { READING_TIME_DEFINITION } from './reading-time.definition';
import { estimateReadingAndSpeakingTime } from './reading-time.logic';

@Component({
  selector: 'fx-feat-reading-time',
  standalone: true,
  imports: [FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './reading-time.component.html',
  styleUrl: './reading-time.component.scss',
})
export class ReadingTimeComponent {
  readonly definition = READING_TIME_DEFINITION;
  readonly text = signal('Pega aquí tu artículo, discurso o guion para estimar el tiempo de lectura silenciosa y de locución en voz alta.');
  readonly wpmRead = signal(220);
  readonly wpmSpeak = signal(135);
  readonly result = computed(() => estimateReadingAndSpeakingTime(this.text(), this.wpmRead(), this.wpmSpeak()));
  onInput(e: Event): void { this.text.set((e.target as HTMLTextAreaElement).value); }
  onNum(t: { set(v: number): void }, e: Event): void { const v = Number((e.target as HTMLInputElement).value); if (Number.isFinite(v)) t.set(v); }
}
