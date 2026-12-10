import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { SQL_FORMATTER_DEFINITION } from './sql-formatter.definition';
import { formatSql } from './sql-formatter.logic';
@Component({
  selector: 'fx-sql-formatter',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, AtralumeCopyButton],
  templateUrl: './sql-formatter.component.html',
  styleUrl: './sql-formatter.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SqlFormatterComponent {
  readonly def = SQL_FORMATTER_DEFINITION;
  readonly input = signal("select id, name from users where active = 1 order by name asc");
  readonly output = computed(() => formatSql(this.input()));
}
