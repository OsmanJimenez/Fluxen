import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { DATE_DIFFERENCE_DEFINITION } from './date-difference.definition';
import { computeDateDiff } from './date-difference.logic';

@Component({
  selector: 'fx-date-difference',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent],
  templateUrl: './date-difference.component.html',
  styleUrl: './date-difference.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DateDifferenceComponent {
  readonly def = DATE_DIFFERENCE_DEFINITION;
  readonly start = signal('2026-01-01');
  readonly end = signal('2026-03-15');
  readonly result = computed(() => computeDateDiff(this.start(), this.end()));
}
