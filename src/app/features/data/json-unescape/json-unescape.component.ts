import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { JSON_UNESCAPE_DEFINITION } from './json-unescape.definition';
import { unescapeJsonString } from './json-unescape.logic';

@Component({
  selector: 'fx-feat-json-unescape',
  standalone: true,
  imports: [AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './json-unescape.component.html',
  styleUrl: './json-unescape.component.scss',
})
export class JsonUnescapeComponent {
  readonly definition = JSON_UNESCAPE_DEFINITION;
  readonly raw = signal('"Hola \"Fluxen\"\\nSegunda línea"');
  readonly state = computed(() => {
    try { return { output: unescapeJsonString(this.raw()), error: null }; }
    catch (err) { return { output: '', error: err instanceof Error ? err.message : 'Secuencia escapada inválida.' }; }
  });
  onInput(e: Event): void { this.raw.set((e.target as HTMLTextAreaElement).value); }
}
