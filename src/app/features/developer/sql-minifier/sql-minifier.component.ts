import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { SQL_MINIFIER_DEFINITION } from './sql-minifier.definition';
import { minifySql } from './sql-minifier.logic';
@Component({
  selector: 'fx-sql-minifier',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, AtralumeCopyButton],
  templateUrl: './sql-minifier.component.html',
  styleUrl: './sql-minifier.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SqlMinifierComponent {
  readonly def = SQL_MINIFIER_DEFINITION;
  readonly input = signal("-- fetch users\\nSELECT id, name\\nFROM users\\nWHERE active = 1;");
  readonly output = computed(() => minifySql(this.input()));
}
