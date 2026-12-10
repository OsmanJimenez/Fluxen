import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { SPLIT_BILL_DEFINITION } from './split-bill.definition';
import { computeSplitBill } from './split-bill.logic';

@Component({
  selector: 'fx-split-bill',
  standalone: true,
  imports: [FormsModule, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  templateUrl: './split-bill.component.html',
  styleUrl: './split-bill.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SplitBillComponent {
  readonly def = SPLIT_BILL_DEFINITION;
  readonly bill = signal(180);
  readonly tipPct = signal(15);
  readonly people = signal(4);
  readonly result = computed(() => computeSplitBill(this.bill(), this.tipPct(), this.people()));
}
