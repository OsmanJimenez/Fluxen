import { ChangeDetectionStrategy, Component, computed, signal, OnDestroy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { COUNTDOWN_TIMER_DEFINITION } from './countdown-timer.definition';
import { computeCountdownParts } from './countdown-timer.logic';
@Component({
  selector: 'fx-countdown-timer',
  standalone: true,
  imports: [FormsModule, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  templateUrl: './countdown-timer.component.html',
  styleUrl: './countdown-timer.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CountdownTimerComponent implements OnDestroy {
  readonly def = COUNTDOWN_TIMER_DEFINITION;
  readonly target = signal('2027-01-01T00:00');
  readonly now = signal(new Date());
  readonly parts = computed(() => computeCountdownParts(this.target(), this.now()));
  private readonly t = setInterval(() => this.now.set(new Date()), 1000);
  ngOnDestroy() { clearInterval(this.t); }
}
