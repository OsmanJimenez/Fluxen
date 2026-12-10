import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { SENTENCE_CASE_DEFINITION } from './sentence-case.definition';
import { toSentenceCase } from './sentence-case.logic';
@Component({
  selector: 'fx-sentence-case',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, AtralumeButton, AtralumeCopyButton],
  templateUrl: './sentence-case.component.html',
  styleUrl: './sentence-case.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SentenceCaseComponent {
  readonly def = SENTENCE_CASE_DEFINITION;
  readonly input = signal("HELLO WORLD. SECOND LINE!");
  readonly state = computed(() => {
    try { return { out: toSentenceCase(this.input()), error: null as string | null }; }
    catch (e) { return { out: '', error: e instanceof Error ? e.message : 'Error de transformación' }; }
  });
  clear() { this.input.set(''); }
}
