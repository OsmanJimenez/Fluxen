import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { NUMBER_BASE_CONVERTER_DEFINITION } from './number-base-converter.definition';
import { convertNumberBases } from './number-base-converter.logic';
@Component({
  selector: 'fx-number-base-converter',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, AtralumeCopyButton],
  templateUrl: './number-base-converter.component.html',
  styleUrl: './number-base-converter.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NumberBaseConverterComponent {
  readonly def = NUMBER_BASE_CONVERTER_DEFINITION;
  readonly value = signal('255');
  readonly fromBase = signal(10);
  readonly toBase = signal(16);
  readonly res = computed(() => convertNumberBases(this.value(), this.fromBase(), this.toBase()));
}
