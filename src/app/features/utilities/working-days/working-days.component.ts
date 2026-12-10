import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { WORKING_DAYS_DEFINITION } from './working-days.definition';
import { computeWorkingDays } from './working-days.logic';

@Component({
  selector: 'fx-working-days',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent],
  templateUrl: './working-days.component.html',
  styleUrl: './working-days.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WorkingDaysComponent {
  readonly def = WORKING_DAYS_DEFINITION;
  readonly start = signal('2026-01-01');
  readonly end = signal('2026-01-31');
  readonly holidays = signal('2026-01-01');
  readonly result = computed(() => computeWorkingDays(this.start(), this.end(), this.holidays()));
}
