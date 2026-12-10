import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { TIMEZONE_CONVERTER_DEFINITION } from './timezone-converter.definition';
import { convertTimeZones, COMMON_ZONES } from './timezone-converter.logic';

@Component({
  selector: 'fx-timezone-converter',
  standalone: true,
  imports: [FormsModule, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  templateUrl: './timezone-converter.component.html',
  styleUrl: './timezone-converter.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TimezoneConverterComponent {
  readonly def = TIMEZONE_CONVERTER_DEFINITION;
  readonly zones = COMMON_ZONES;
  readonly isoInstant = signal(new Date().toISOString().slice(0, 16));
  readonly rows = computed(() => convertTimeZones(this.isoInstant()));
}
