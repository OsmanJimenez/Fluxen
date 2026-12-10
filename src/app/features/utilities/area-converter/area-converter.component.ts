import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { AREA_CONVERTER_DEFINITION } from './area-converter.definition';
import { convertAll, UNITS } from './area-converter.logic';

@Component({
  selector: 'fx-area-converter',
  standalone: true,
  imports: [FormsModule, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  templateUrl: './area-converter.component.html',
  styleUrl: './area-converter.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AreaConverterComponent {
  readonly def = AREA_CONVERTER_DEFINITION;
  readonly units = UNITS;
  readonly value = signal(100);
  readonly fromUnit = signal('m2');
  readonly toUnit = signal('ft2');
  readonly table = computed(() => convertAll(this.value(), this.fromUnit()));
  readonly primary = computed(() => this.table().find((r) => r.id === this.toUnit())?.value ?? 0);
  swap() { const f = this.fromUnit(); this.fromUnit.set(this.toUnit()); this.toUnit.set(f); }
}
