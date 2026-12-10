import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { WEEK_NUMBER_DEFINITION } from './week-number.definition';
import { computeIsoWeekInfo } from './week-number.logic';

@Component({
  selector: 'fx-week-number',
  standalone: true,
  imports: [FormsModule, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  templateUrl: './week-number.component.html',
  styleUrl: './week-number.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WeekNumberComponent {
  readonly def = WEEK_NUMBER_DEFINITION;
  readonly date = signal(new Date().toISOString().slice(0, 10));
  readonly result = computed(() => computeIsoWeekInfo(this.date()));
}
