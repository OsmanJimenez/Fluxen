import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { JSON_VIEWER_DEFINITION } from './json-viewer.definition';
import { buildJsonTreeRows, JsonTreeRow } from './json-viewer.logic';

@Component({
  selector: 'fx-feat-json-viewer',
  standalone: true,
  imports: [AtralumeBadge, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './json-viewer.component.html',
  styleUrl: './json-viewer.component.scss',
})
export class JsonViewerComponent {
  readonly definition = JSON_VIEWER_DEFINITION;
  readonly raw = signal('{\n  "project": "Fluxen",\n  "metrics": { "verified": 250, "offline": true },\n  "tags": ["angular", "atralume"]\n}');
  readonly query = signal('');

  readonly state = computed<{ rows: JsonTreeRow[]; error: string | null }>(() => {
    try {
      const all = buildJsonTreeRows(this.raw());
      const q = this.query().trim().toLowerCase();
      const filtered = q ? all.filter((r) => r.path.toLowerCase().includes(q) || r.preview.toLowerCase().includes(q)) : all;
      return { rows: filtered, error: null };
    } catch (err) {
      return { rows: [], error: err instanceof Error ? err.message : 'JSON inválido.' };
    }
  });

  onJson(e: Event): void { this.raw.set((e.target as HTMLTextAreaElement).value); }
  onQuery(e: Event): void { this.query.set((e.target as HTMLInputElement).value); }
}
