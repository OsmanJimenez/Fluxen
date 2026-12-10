import { ChangeDetectionStrategy, Component, computed, signal, OnDestroy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { TIMER_DEFINITION } from './timer.definition';
import { formatTimerSeconds } from './timer.logic';
@Component({
  selector: 'fx-timer',
  standalone: true,
  imports: [FormsModule, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  templateUrl: './timer.component.html',
  styleUrl: './timer.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TimerComponent implements OnDestroy {
  readonly def = TIMER_DEFINITION;
  readonly minutes = signal(5);
  readonly seconds = signal(0);
  readonly remaining = signal(300);
  readonly running = signal(false);
  readonly formatted = computed(() => formatTimerSeconds(this.remaining()));
  private intervalId: ReturnType<typeof setInterval> | null = null;
  applyConfig() { this.pause(); this.remaining.set(Math.max(0, this.minutes() * 60 + this.seconds())); }
  start() {
    if (this.running() || this.remaining() <= 0) return;
    this.running.set(true);
    this.intervalId = setInterval(() => {
      const next = this.remaining() - 1;
      this.remaining.set(Math.max(0, next));
      if (next <= 0) this.pause();
    }, 1000);
  }
  pause() { this.running.set(false); if (this.intervalId) { clearInterval(this.intervalId); this.intervalId = null; } }
  ngOnDestroy() { this.pause(); }
}
