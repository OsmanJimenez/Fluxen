import { ChangeDetectionStrategy, Component, computed, signal, OnDestroy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { STOPWATCH_DEFINITION } from './stopwatch.definition';
import { formatStopwatchMs } from './stopwatch.logic';
@Component({
  selector: 'fx-stopwatch',
  standalone: true,
  imports: [FormsModule, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  templateUrl: './stopwatch.component.html',
  styleUrl: './stopwatch.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StopwatchComponent implements OnDestroy {
  readonly def = STOPWATCH_DEFINITION;
  readonly elapsedMs = signal(0);
  readonly running = signal(false);
  readonly laps = signal<string[]>([]);
  readonly display = computed(() => formatStopwatchMs(this.elapsedMs()));
  private startedAt = 0;
  private timer: ReturnType<typeof setInterval> | null = null;
  toggle() {
    if (this.running()) {
      this.running.set(false);
      if (this.timer) { clearInterval(this.timer); this.timer = null; }
    } else {
      this.startedAt = performance.now() - this.elapsedMs();
      this.running.set(true);
      this.timer = setInterval(() => this.elapsedMs.set(performance.now() - this.startedAt), 30);
    }
  }
  lap() { this.laps.update((l) => [this.display(), ...l]); }
  reset() { if (this.running()) this.toggle(); this.elapsedMs.set(0); this.laps.set([]); }
  ngOnDestroy() { if (this.timer) clearInterval(this.timer); }
}
