import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { AtralumeIcon } from '@osmanjimenez/atralume/icon';
import {
  calculatePercentChange,
  calculatePercentOf,
  calculateWhatPercent,
} from './percentage-calculator.logic';

@Component({
  selector: 'fx-percentage-calculator',
  standalone: true,
  imports: [FormsModule, RouterLink, AtralumeBadge, AtralumeCopyButton, AtralumeIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './percentage-calculator.component.html',
  styleUrl: './percentage-calculator.component.scss',
})
export class PercentageCalculatorComponent {
  readonly String = String;
  readonly pct1 = signal(19);
  readonly base1 = signal(250);
  readonly part2 = signal(45);
  readonly total2 = signal(180);
  readonly from3 = signal(200);
  readonly to3 = signal(260);

  readonly res1 = computed(() => calculatePercentOf(this.pct1(), this.base1()));

  readonly res2State = computed(() => {
    try { return { val: calculateWhatPercent(this.part2(), this.total2()), err: null }; }
    catch (e) { return { val: null, err: e instanceof Error ? e.message : 'Error' }; }
  });
  readonly res2 = computed(() => this.res2State().val);
  readonly res2Error = computed(() => this.res2State().err);

  readonly res3State = computed(() => {
    try { return { val: calculatePercentChange(this.from3(), this.to3()), err: null }; }
    catch (e) { return { val: null, err: e instanceof Error ? e.message : 'Error' }; }
  });
  readonly res3 = computed(() => this.res3State().val);
  readonly res3Error = computed(() => this.res3State().err);

  fmt(n: number): string {
    return Number(n.toFixed(4)).toLocaleString('es-ES', { maximumFractionDigits: 4 });
  }
}
