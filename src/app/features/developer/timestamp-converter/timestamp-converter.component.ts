import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { TIMESTAMP_CONVERTER_DEFINITION } from './timestamp-converter.definition';
import { convertTimestampInput } from './timestamp-converter.logic';
@Component({
  selector: 'fx-timestamp-converter',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, AtralumeButton, AtralumeCopyButton],
  templateUrl: './timestamp-converter.component.html',
  styleUrl: './timestamp-converter.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TimestampConverterComponent {
  readonly def = TIMESTAMP_CONVERTER_DEFINITION;
  readonly input = signal('' + Math.floor(Date.now() / 1000));
  readonly res = computed(() => convertTimestampInput(this.input()));
  setNow() { this.input.set('' + Math.floor(Date.now() / 1000)); }
}
