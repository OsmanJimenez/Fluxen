import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { JSON_SCHEMA_DEFINITION } from './json-schema.definition';
import { generateJsonSchemaFromSample } from './json-schema.logic';

@Component({
  selector: 'fx-feat-json-schema',
  standalone: true,
  imports: [AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './json-schema.component.html',
  styleUrl: './json-schema.component.scss',
})
export class JsonSchemaComponent {
  readonly definition = JSON_SCHEMA_DEFINITION;
  readonly raw = signal('{\n  "id": 101,\n  "name": "Fluxen",\n  "active": true,\n  "tags": ["local", "pwa"]\n}');
  readonly state = computed(() => {
    try { return { output: generateJsonSchemaFromSample(this.raw()), error: null }; }
    catch (err) { return { output: '', error: err instanceof Error ? err.message : 'JSON inválido.' }; }
  });
  onInput(e: Event): void { this.raw.set((e.target as HTMLTextAreaElement).value); }
}
