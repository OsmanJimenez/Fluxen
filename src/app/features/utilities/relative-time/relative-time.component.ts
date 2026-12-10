import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { RELATIVE_TIME_DEFINITION } from './relative-time.definition';
import { formatRelativeTime } from './relative-time.logic';

@Component({
  selector: 'fx-relative-time',
  standalone: true,
  imports: [FormsModule, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  templateUrl: './relative-time.component.html',
  styleUrl: './relative-time.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RelativeTimeComponent {
  readonly def = RELATIVE_TIME_DEFINITION;
  readonly target = signal('2026-12-31T00:00:00');
  readonly locale = signal('es');
  readonly result = computed(() => formatRelativeTime(this.target(), new Date(), this.locale()));
}
