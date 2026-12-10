import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { HTTP_HEADERS_REFERENCE_DEFINITION } from './http-headers-reference.definition';
import { filterHttpHeaders } from './http-headers-reference.logic';
@Component({
  selector: 'fx-http-headers-reference',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent],
  templateUrl: './http-headers-reference.component.html',
  styleUrl: './http-headers-reference.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HttpHeadersReferenceComponent {
  readonly def = HTTP_HEADERS_REFERENCE_DEFINITION;
  readonly query = signal('');
  readonly items = computed(() => filterHttpHeaders(this.query()));
}
