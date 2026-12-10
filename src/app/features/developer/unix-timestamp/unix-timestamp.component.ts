import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { UNIX_TIMESTAMP_DEFINITION } from './unix-timestamp.definition';
import { convertTimestampInput } from './unix-timestamp.logic';
@Component({
  selector: 'fx-unix-timestamp',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, AtralumeButton, AtralumeCopyButton],
  templateUrl: './unix-timestamp.component.html',
  styleUrl: './unix-timestamp.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UnixTimestampComponent {
  readonly def = UNIX_TIMESTAMP_DEFINITION;
  readonly input = signal('' + Math.floor(Date.now() / 1000));
  readonly res = computed(() => convertTimestampInput(this.input()));
  setNow() { this.input.set('' + Math.floor(Date.now() / 1000)); }
}
