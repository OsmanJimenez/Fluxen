import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { ISO_8601_FORMATTER_DEFINITION } from './iso-8601-formatter.definition';
import { formatDateStandard } from './iso-8601-formatter.logic';

@Component({
  selector: 'fx-iso-8601-formatter',
  standalone: true,
  imports: [FormsModule, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  templateUrl: './iso-8601-formatter.component.html',
  styleUrl: './iso-8601-formatter.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Iso8601FormatterComponent {
  readonly def = ISO_8601_FORMATTER_DEFINITION;
  readonly input = signal(new Date().toISOString().slice(0, 19));
  readonly result = computed(() => formatDateStandard(this.input()));
}
