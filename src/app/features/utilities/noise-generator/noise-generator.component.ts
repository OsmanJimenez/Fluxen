import { ChangeDetectionStrategy, Component, computed, signal, OnDestroy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { NOISE_GENERATOR_DEFINITION } from './noise-generator.definition';
import { generateNoiseSamples, NoiseColor } from './noise-generator.logic';
@Component({
  selector: 'fx-noise-generator',
  standalone: true,
  imports: [FormsModule, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  templateUrl: './noise-generator.component.html',
  styleUrl: './noise-generator.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NoiseGeneratorComponent implements OnDestroy {
  readonly def = NOISE_GENERATOR_DEFINITION;
  readonly color = signal<NoiseColor>('pink');
  readonly volume = signal(0.3);
  readonly playing = signal(false);
  private ctx: AudioContext | null = null;
  private src: AudioBufferSourceNode | null = null;
  private gain: GainNode | null = null;
  toggle() {
    if (this.playing()) { this.stop(); return; }
    this.ctx = new AudioContext();
    const sr = this.ctx.sampleRate;
    const buf = this.ctx.createBuffer(1, sr * 2, sr);
    buf.getChannelData(0).set(generateNoiseSamples(this.color(), sr * 2));
    this.src = this.ctx.createBufferSource();
    this.src.buffer = buf; this.src.loop = true;
    this.gain = this.ctx.createGain();
    this.gain.gain.value = this.volume();
    this.src.connect(this.gain); this.gain.connect(this.ctx.destination);
    this.src.start();
    this.playing.set(true);
  }
  setColor(c: NoiseColor) { this.color.set(c); if (this.playing()) { this.stop(); this.toggle(); } }
  setVol(v: number) { this.volume.set(v); if (this.gain) this.gain.gain.value = v; }
  stop() { this.playing.set(false); try { this.src?.stop(); } catch {} this.src = null; this.ctx?.close(); this.ctx = null; }
  ngOnDestroy() { this.stop(); }
}
