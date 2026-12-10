import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { BYTES_CONVERTER_DEFINITION } from './bytes-converter.definition';
import { convertAll, UNITS } from './bytes-converter.logic';

@Component({
  selector: 'fx-bytes-converter',
  standalone: true,
  imports: [FormsModule, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  templateUrl: './bytes-converter.component.html',
  styleUrl: './bytes-converter.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BytesConverterComponent {
  readonly def = BYTES_CONVERTER_DEFINITION;
  readonly units = UNITS;
  readonly value = signal(1);
  readonly fromUnit = signal('GB');
  readonly toUnit = signal('MiB');
  readonly table = computed(() => convertAll(this.value(), this.fromUnit()));
  readonly primary = computed(() => this.table().find((r) => r.id === this.toUnit())?.value ?? 0);
  swap() { const f = this.fromUnit(); this.fromUnit.set(this.toUnit()); this.toUnit.set(f); }
}
