import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { JSON_ESCAPE_DEFINITION } from './json-escape.definition';
import { escapeTextForJson } from './json-escape.logic';

@Component({
  selector: 'fx-feat-json-escape',
  standalone: true,
  imports: [AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './json-escape.component.html',
  styleUrl: './json-escape.component.scss',
})
export class JsonEscapeComponent {
  readonly definition = JSON_ESCAPE_DEFINITION;
  readonly raw = signal('Línea 1 con "comillas" y \\ barra invertida\nLínea 2');
  readonly wrapQuotes = signal(true);
  readonly output = computed(() => escapeTextForJson(this.raw(), this.wrapQuotes()));
  onInput(e: Event): void { this.raw.set((e.target as HTMLTextAreaElement).value); }
}
