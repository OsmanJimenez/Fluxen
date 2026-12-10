import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { YAML_JSON_DEFINITION } from './yaml-json.definition';
import { jsonToYamlString, yamlToJsonString } from './yaml-json.logic';

@Component({
  selector: 'fx-feat-yaml-json',
  standalone: true,
  imports: [AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './yaml-json.component.html',
  styleUrl: './yaml-json.component.scss',
})
export class YamlJsonComponent {
  readonly definition = YAML_JSON_DEFINITION;
  readonly direction = signal<'yaml-to-json' | 'json-to-yaml'>('yaml-to-json');
  readonly input = signal('name: Fluxen\nversion: 2\noffline: true\ntags:\n  - angular\n  - pwa');

  readonly state = computed(() => {
    try {
      const out =
        this.direction() === 'yaml-to-json'
          ? yamlToJsonString(this.input())
          : jsonToYamlString(JSON.parse(this.input()));
      return { output: out, error: null };
    } catch (err) {
      return { output: '', error: err instanceof Error ? err.message : 'Error de conversión.' };
    }
  });

  onInput(e: Event): void { this.input.set((e.target as HTMLTextAreaElement).value); }
}
