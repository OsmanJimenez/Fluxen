import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { VOLUME_CONVERTER_DEFINITION } from './volume-converter.definition';
import { convertAll, UNITS } from './volume-converter.logic';

@Component({
  selector: 'fx-volume-converter',
  standalone: true,
  imports: [FormsModule, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  templateUrl: './volume-converter.component.html',
  styleUrl: './volume-converter.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class VolumeConverterComponent {
  readonly def = VOLUME_CONVERTER_DEFINITION;
  readonly units = UNITS;
  readonly value = signal(10);
  readonly fromUnit = signal('l');
  readonly toUnit = signal('gal_us');
  readonly table = computed(() => convertAll(this.value(), this.fromUnit()));
  readonly primary = computed(() => this.table().find((r) => r.id === this.toUnit())?.value ?? 0);
  swap() { const f = this.fromUnit(); this.fromUnit.set(this.toUnit()); this.toUnit.set(f); }
}
