import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { UNICODE_INSPECTOR_DEFINITION } from './unicode-inspector.definition';
import { inspectUnicodeChars } from './unicode-inspector.logic';
@Component({
  selector: 'fx-unicode-inspector',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent],
  templateUrl: './unicode-inspector.component.html',
  styleUrl: './unicode-inspector.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UnicodeInspectorComponent {
  readonly def = UNICODE_INSPECTOR_DEFINITION;
  readonly input = signal('Añ€🚀');
  readonly rows = computed(() => inspectUnicodeChars(this.input()));
}
