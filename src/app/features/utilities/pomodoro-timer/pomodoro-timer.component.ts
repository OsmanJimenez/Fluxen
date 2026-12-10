import { ChangeDetectionStrategy, Component, computed, signal, OnDestroy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { POMODORO_TIMER_DEFINITION } from './pomodoro-timer.definition';
import { formatPomodoro, getPomodoroDuration, PomodoroPhase } from './pomodoro-timer.logic';
@Component({
  selector: 'fx-pomodoro-timer',
  standalone: true,
  imports: [FormsModule, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  templateUrl: './pomodoro-timer.component.html',
  styleUrl: './pomodoro-timer.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PomodoroTimerComponent implements OnDestroy {
  readonly def = POMODORO_TIMER_DEFINITION;
  readonly phase = signal<PomodoroPhase>('focus');
  readonly remaining = signal(getPomodoroDuration('focus'));
  readonly running = signal(false);
  readonly completed = signal(0);
  readonly display = computed(() => formatPomodoro(this.remaining()));
  private timer: ReturnType<typeof setInterval> | null = null;
  setPhase(p: PomodoroPhase) { this.pause(); this.phase.set(p); this.remaining.set(getPomodoroDuration(p)); }
  toggle() {
    if (this.running()) { this.pause(); return; }
    this.running.set(true);
    this.timer = setInterval(() => {
      const next = this.remaining() - 1;
      this.remaining.set(Math.max(0, next));
      if (next <= 0) {
        this.pause();
        if (this.phase() === 'focus') this.completed.update((c) => c + 1);
      }
    }, 1000);
  }
  pause() { this.running.set(false); if (this.timer) { clearInterval(this.timer); this.timer = null; } }
  ngOnDestroy() { this.pause(); }
}
