import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { SQL_IN_CLAUSE_DEFINITION } from './sql-in-clause.definition';
import { buildSqlInClause } from './sql-in-clause.logic';
@Component({
  selector: 'fx-sql-in-clause',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, AtralumeCopyButton],
  templateUrl: './sql-in-clause.component.html',
  styleUrl: './sql-in-clause.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SqlInClauseComponent {
  readonly def = SQL_IN_CLAUSE_DEFINITION;
  readonly raw = signal('alice\nbob\ncharlie');
  readonly quote = signal(true);
  readonly clause = computed(() => buildSqlInClause(this.raw(), this.quote()));
}
