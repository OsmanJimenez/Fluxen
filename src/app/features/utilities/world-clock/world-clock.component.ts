import { ChangeDetectionStrategy, Component, computed, signal, OnDestroy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { WORLD_CLOCK_DEFINITION } from './world-clock.definition';
import { getWorldClockSnapshot } from './world-clock.logic';
@Component({
  selector: 'fx-world-clock',
  standalone: true,
  imports: [FormsModule, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  templateUrl: './world-clock.component.html',
  styleUrl: './world-clock.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WorldClockComponent implements OnDestroy {
  readonly def = WORLD_CLOCK_DEFINITION;
  readonly now = signal(new Date());
  readonly clocks = computed(() => getWorldClockSnapshot(this.now()));
  private readonly timer = setInterval(() => this.now.set(new Date()), 1000);
  ngOnDestroy() { clearInterval(this.timer); }
}
