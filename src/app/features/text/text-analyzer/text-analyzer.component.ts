import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { TEXT_ANALYZER_DEFINITION } from './text-analyzer.definition';
import { analyzeFullText } from './text-analyzer.logic';

@Component({
  selector: 'fx-feat-text-analyzer',
  standalone: true,
  imports: [AtralumeBadge, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './text-analyzer.component.html',
  styleUrl: './text-analyzer.component.scss',
})
export class TextAnalyzerComponent {
  readonly definition = TEXT_ANALYZER_DEFINITION;
  readonly text = signal('Fluxen analiza texto localmente en el navegador. El análisis de texto incluye palabras frecuentes, oraciones y párrafos.');
  readonly report = computed(() => analyzeFullText(this.text()));
  onInput(e: Event): void { this.text.set((e.target as HTMLTextAreaElement).value); }
}
