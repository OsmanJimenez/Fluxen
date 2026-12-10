import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { UNIT_PRICE_DEFINITION } from './unit-price.definition';
import { compareUnitPrices } from './unit-price.logic';

@Component({
  selector: 'fx-unit-price',
  standalone: true,
  imports: [FormsModule, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  templateUrl: './unit-price.component.html',
  styleUrl: './unit-price.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UnitPriceComponent {
  readonly def = UNIT_PRICE_DEFINITION;
  readonly priceA = signal(4.99);
  readonly qtyA = signal(500);
  readonly priceB = signal(7.49);
  readonly qtyB = signal(850);
  readonly result = computed(() => compareUnitPrices(this.priceA(), this.qtyA(), this.priceB(), this.qtyB()));
}
