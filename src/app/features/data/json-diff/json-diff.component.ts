import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { JSON_DIFF_DEFINITION } from './json-diff.definition';
import { compareJsonStrings, JsonDiffEntry } from './json-diff.logic';

@Component({
  selector: 'fx-feat-json-diff',
  standalone: true,
  imports: [AtralumeBadge, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './json-diff.component.html',
  styleUrl: './json-diff.component.scss',
})
export class JsonDiffComponent {
  readonly definition = JSON_DIFF_DEFINITION;
  readonly leftJson = signal('{\n  "name": "Fluxen",\n  "version": 1,\n  "offline": true\n}');
  readonly rightJson = signal('{\n  "offline": true,\n  "name": "Fluxen",\n  "version": 2,\n  "pwa": true\n}');

  readonly state = computed<{ diffs: JsonDiffEntry[]; error: string | null }>(() => {
    try { return { diffs: compareJsonStrings(this.leftJson(), this.rightJson()), error: null }; }
    catch (err) { return { diffs: [], error: err instanceof Error ? err.message : 'JSON inválido.' }; }
  });

  onLeft(e: Event): void { this.leftJson.set((e.target as HTMLTextAreaElement).value); }
  onRight(e: Event): void { this.rightJson.set((e.target as HTMLTextAreaElement).value); }
}
