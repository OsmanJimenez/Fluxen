import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { JSON_TO_TYPESCRIPT_DEFINITION } from './json-to-typescript.definition';
import { generateTypeScriptInterfaces } from './json-to-typescript.logic';

@Component({
  selector: 'fx-feat-json-to-typescript',
  standalone: true,
  imports: [AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './json-to-typescript.component.html',
  styleUrl: './json-to-typescript.component.scss',
})
export class JsonToTypescriptComponent {
  readonly definition = JSON_TO_TYPESCRIPT_DEFINITION;
  readonly raw = signal('{\n  "id": 1,\n  "user": { "name": "Ana", "verified": true },\n  "roles": ["admin"]\n}');
  readonly rootName = signal('ApiResponse');
  readonly state = computed(() => {
    try { return { output: generateTypeScriptInterfaces(this.raw(), this.rootName() || 'Root'), error: null }; }
    catch (err) { return { output: '', error: err instanceof Error ? err.message : 'JSON inválido.' }; }
  });
  onInput(e: Event): void { this.raw.set((e.target as HTMLTextAreaElement).value); }
  onRoot(e: Event): void { this.rootName.set((e.target as HTMLInputElement).value); }
}
