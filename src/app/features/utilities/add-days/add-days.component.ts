import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { ADD_DAYS_DEFINITION } from './add-days.definition';
import { shiftDateByDays } from './add-days.logic';

@Component({
  selector: 'fx-add-days',
  standalone: true,
  imports: [FormsModule, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  templateUrl: './add-days.component.html',
  styleUrl: './add-days.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AddDaysComponent {
  readonly def = ADD_DAYS_DEFINITION;
  readonly baseDate = signal('2026-01-15');
  readonly days = signal(45);
  readonly result = computed(() => shiftDateByDays(this.baseDate(), this.days()));
}
