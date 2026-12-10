import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { LENGTH_CONVERTER_DEFINITION } from './length-converter.definition';
import { convertAll, UNITS } from './length-converter.logic';

@Component({
  selector: 'fx-length-converter',
  standalone: true,
  imports: [FormsModule, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  templateUrl: './length-converter.component.html',
  styleUrl: './length-converter.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LengthConverterComponent {
  readonly def = LENGTH_CONVERTER_DEFINITION;
  readonly units = UNITS;
  readonly value = signal(10);
  readonly fromUnit = signal('km');
  readonly toUnit = signal('mi');
  readonly table = computed(() => convertAll(this.value(), this.fromUnit()));
  readonly primary = computed(() => this.table().find((r) => r.id === this.toUnit())?.value ?? 0);
  swap() { const f = this.fromUnit(); this.fromUnit.set(this.toUnit()); this.toUnit.set(f); }
}
