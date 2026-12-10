import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { CRON_HELPER_DEFINITION } from './cron-helper.definition';
import { explainCronAndNextRuns } from './cron-helper.logic';
@Component({
  selector: 'fx-cron-helper',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, AtralumeCopyButton],
  templateUrl: './cron-helper.component.html',
  styleUrl: './cron-helper.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CronHelperComponent {
  readonly def = CRON_HELPER_DEFINITION;
  readonly expr = signal('*/15 9-17 * * 1-5');
  readonly res = computed(() => explainCronAndNextRuns(this.expr(), 6));
}
