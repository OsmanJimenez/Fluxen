import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { ASCII_TABLE_DEFINITION } from './ascii-table.definition';
import { buildAsciiTable } from './ascii-table.logic';
@Component({
  selector: 'fx-ascii-table',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent],
  templateUrl: './ascii-table.component.html',
  styleUrl: './ascii-table.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AsciiTableComponent {
  readonly def = ASCII_TABLE_DEFINITION;
  readonly query = signal('');
  readonly rows = computed(() => buildAsciiTable(this.query()));
}
