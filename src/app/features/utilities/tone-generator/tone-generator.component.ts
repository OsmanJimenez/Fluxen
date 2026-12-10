import { ChangeDetectionStrategy, Component, computed, signal, OnDestroy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { TONE_GENERATOR_DEFINITION } from './tone-generator.definition';
import { frequencyToNoteName } from './tone-generator.logic';
@Component({
  selector: 'fx-tone-generator',
  standalone: true,
  imports: [FormsModule, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  templateUrl: './tone-generator.component.html',
  styleUrl: './tone-generator.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ToneGeneratorComponent implements OnDestroy {
  readonly def = TONE_GENERATOR_DEFINITION;
  readonly frequency = signal(440);
  readonly wave = signal<OscillatorType>('sine');
  readonly volume = signal(0.25);
  readonly playing = signal(false);
  readonly noteName = computed(() => frequencyToNoteName(this.frequency()));
  private ctx: AudioContext | null = null;
  private osc: OscillatorNode | null = null;
  private gain: GainNode | null = null;
  toggle() {
    if (this.playing()) { this.stop(); return; }
    this.ctx = new AudioContext();
    this.osc = this.ctx.createOscillator();
    this.osc.type = this.wave();
    this.osc.frequency.value = this.frequency();
    this.gain = this.ctx.createGain();
    this.gain.gain.value = this.volume();
    this.osc.connect(this.gain); this.gain.connect(this.ctx.destination);
    this.osc.start();
    this.playing.set(true);
  }
  updateFreq(hz: number) { this.frequency.set(hz); if (this.osc) this.osc.frequency.value = hz; }
  updateWave(w: OscillatorType) { this.wave.set(w); if (this.osc) this.osc.type = w; }
  updateVol(v: number) { this.volume.set(v); if (this.gain) this.gain.gain.value = v; }
  stop() { this.playing.set(false); try { this.osc?.stop(); } catch {} this.osc = null; this.ctx?.close(); this.ctx = null; }
  ngOnDestroy() { this.stop(); }
}
