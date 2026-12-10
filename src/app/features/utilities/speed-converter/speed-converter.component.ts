import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { SPEED_CONVERTER_DEFINITION } from './speed-converter.definition';
import { convertAll, UNITS } from './speed-converter.logic';

@Component({
  selector: 'fx-speed-converter',
  standalone: true,
  imports: [FormsModule, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  templateUrl: './speed-converter.component.html',
  styleUrl: './speed-converter.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SpeedConverterComponent {
  readonly def = SPEED_CONVERTER_DEFINITION;
  readonly units = UNITS;
  readonly value = signal(100);
  readonly fromUnit = signal('kmh');
  readonly toUnit = signal('mph');
  readonly table = computed(() => convertAll(this.value(), this.fromUnit()));
  readonly primary = computed(() => this.table().find((r) => r.id === this.toUnit())?.value ?? 0);
  swap() { const f = this.fromUnit(); this.fromUnit.set(this.toUnit()); this.toUnit.set(f); }
}
