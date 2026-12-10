import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { JSON_STUDIO_DEFINITION } from './json-studio.definition';
import { processJsonStudio } from './json-studio.logic';

@Component({
  selector: 'fx-feat-json-studio',
  standalone: true,
  imports: [AtralumeBadge, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './json-studio.component.html',
  styleUrl: './json-studio.component.scss',
})
export class JsonStudioComponent {
  readonly definition = JSON_STUDIO_DEFINITION;
  readonly raw = signal('{"app":"Fluxen","version":"2.0","modules":["pdf","images","data"]}');
  readonly mode = signal<'pretty-2' | 'pretty-4' | 'minify'>('pretty-2');
  readonly state = computed(() => {
    try { return { data: processJsonStudio(this.raw(), this.mode()), error: null }; }
    catch (err) { return { data: null, error: err instanceof Error ? err.message : 'JSON inválido.' }; }
  });
  onInput(e: Event): void { this.raw.set((e.target as HTMLTextAreaElement).value); }
  download(): void {
    const out = this.state().data?.output;
    if (out) triggerBlobDownload(new Blob([out], { type: 'application/json' }), 'data.json');
  }
}
