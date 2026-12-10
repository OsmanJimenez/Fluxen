import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { TEMPERATURE_CONVERTER_DEFINITION } from './temperature-converter.definition';
import { convertAllTemp } from './temperature-converter.logic';

@Component({
  selector: 'fx-temperature-converter',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent],
  templateUrl: './temperature-converter.component.html',
  styleUrl: './temperature-converter.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TemperatureConverterComponent {
  readonly def = TEMPERATURE_CONVERTER_DEFINITION;
  readonly value = signal(25);
  readonly from = signal<'C' | 'F' | 'K' | 'R'>('C');
  readonly result = computed(() => convertAllTemp(this.value(), this.from()));
}
