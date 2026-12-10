import { ChangeDetectionStrategy, Component, computed, signal, OnDestroy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { METRONOME_DEFINITION } from './metronome.definition';
import { bpmToIntervalMs } from './metronome.logic';
@Component({
  selector: 'fx-metronome',
  standalone: true,
  imports: [FormsModule, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  templateUrl: './metronome.component.html',
  styleUrl: './metronome.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MetronomeComponent implements OnDestroy {
  readonly def = METRONOME_DEFINITION;
  readonly bpm = signal(120);
  readonly beatsPerBar = signal(4);
  readonly currentBeat = signal(0);
  readonly running = signal(false);
  private ctx: AudioContext | null = null;
  private timer: ReturnType<typeof setInterval> | null = null;
  private click(accent: boolean) {
    if (!this.ctx) this.ctx = new AudioContext();
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.frequency.value = accent ? 1100 : 750;
    gain.gain.setValueAtTime(0.3, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.05);
    osc.connect(gain); gain.connect(this.ctx.destination);
    osc.start(); osc.stop(this.ctx.currentTime + 0.06);
  }
  toggle() {
    if (this.running()) { this.stop(); return; }
    this.running.set(true);
    let beat = 0;
    const tick = () => {
      beat = (beat % this.beatsPerBar()) + 1;
      this.currentBeat.set(beat);
      this.click(beat === 1);
    };
    tick();
    this.timer = setInterval(tick, bpmToIntervalMs(this.bpm()));
  }
  setBpm(v: number) { this.bpm.set(v); if (this.running()) { this.stop(); this.toggle(); } }
  stop() { this.running.set(false); if (this.timer) { clearInterval(this.timer); this.timer = null; } }
  ngOnDestroy() { this.stop(); this.ctx?.close(); }
}
