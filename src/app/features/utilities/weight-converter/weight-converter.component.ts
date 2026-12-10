import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { WEIGHT_CONVERTER_DEFINITION } from './weight-converter.definition';
import { convertAll, UNITS } from './weight-converter.logic';

@Component({
  selector: 'fx-weight-converter',
  standalone: true,
  imports: [FormsModule, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  templateUrl: './weight-converter.component.html',
  styleUrl: './weight-converter.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WeightConverterComponent {
  readonly def = WEIGHT_CONVERTER_DEFINITION;
  readonly units = UNITS;
  readonly value = signal(70);
  readonly fromUnit = signal('kg');
  readonly toUnit = signal('lb');
  readonly table = computed(() => convertAll(this.value(), this.fromUnit()));
  readonly primary = computed(() => this.table().find((r) => r.id === this.toUnit())?.value ?? 0);
  swap() { const f = this.fromUnit(); this.fromUnit.set(this.toUnit()); this.toUnit.set(f); }
}
