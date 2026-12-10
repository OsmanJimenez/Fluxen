import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { SQL_INSERT_GENERATOR_DEFINITION } from './sql-insert-generator.definition';
import { buildSqlInserts } from './sql-insert-generator.logic';
@Component({
  selector: 'fx-sql-insert-generator',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, AtralumeCopyButton],
  templateUrl: './sql-insert-generator.component.html',
  styleUrl: './sql-insert-generator.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SqlInsertGeneratorComponent {
  readonly def = SQL_INSERT_GENERATOR_DEFINITION;
  readonly table = signal('users');
  readonly json = signal('[{"id":1,"name":"Ada"},{"id":2,"name":"Alan"}]');
  readonly res = computed(() => buildSqlInserts(this.table(), this.json()));
}
