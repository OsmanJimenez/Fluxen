import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { JSON_TO_SQL_DEFINITION } from './json-to-sql.definition';
import { convertJsonToSqlInserts } from './json-to-sql.logic';

@Component({
  selector: 'fx-feat-json-to-sql',
  standalone: true,
  imports: [AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './json-to-sql.component.html',
  styleUrl: './json-to-sql.component.scss',
})
export class JsonToSqlComponent {
  readonly definition = JSON_TO_SQL_DEFINITION;
  readonly raw = signal('[\n  { "id": 1, "name": "Alice", "active": true },\n  { "id": 2, "name": "Bob", "active": false }\n]');
  readonly tableName = signal('users');
  readonly state = computed(() => {
    try { return { output: convertJsonToSqlInserts(this.raw(), this.tableName()), error: null }; }
    catch (err) { return { output: '', error: err instanceof Error ? err.message : 'JSON inválido.' }; }
  });
  onInput(e: Event): void { this.raw.set((e.target as HTMLTextAreaElement).value); }
  onTable(e: Event): void { this.tableName.set((e.target as HTMLInputElement).value); }
}
