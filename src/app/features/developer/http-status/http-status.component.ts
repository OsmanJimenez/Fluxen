import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { HTTP_STATUS_DEFINITION } from './http-status.definition';
import { filterHttpStatuses } from './http-status.logic';
@Component({
  selector: 'fx-http-status',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent],
  templateUrl: './http-status.component.html',
  styleUrl: './http-status.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HttpStatusComponent {
  readonly def = HTTP_STATUS_DEFINITION;
  readonly query = signal('');
  readonly items = computed(() => filterHttpStatuses(this.query()));
}
