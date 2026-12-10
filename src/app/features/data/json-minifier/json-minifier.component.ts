import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { JSON_MINIFIER_DEFINITION } from './json-minifier.definition';
import { minifyJsonString } from './json-minifier.logic';

@Component({
  selector: 'fx-feat-json-minifier',
  standalone: true,
  imports: [AtralumeBadge, AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './json-minifier.component.html',
  styleUrl: './json-minifier.component.scss',
})
export class JsonMinifierComponent {
  readonly definition = JSON_MINIFIER_DEFINITION;
  readonly raw = signal('{\n  "service": "Fluxen",\n  "features": [\n    "offline",\n    "privacy"\n  ]\n}');
  readonly state = computed(() => {
    try { return { data: minifyJsonString(this.raw()), error: null }; }
    catch (err) { return { data: null, error: err instanceof Error ? err.message : 'JSON inválido.' }; }
  });
  onInput(e: Event): void { this.raw.set((e.target as HTMLTextAreaElement).value); }
}
