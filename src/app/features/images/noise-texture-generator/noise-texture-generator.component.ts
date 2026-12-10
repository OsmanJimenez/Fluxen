import { ChangeDetectionStrategy, Component, OnDestroy, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { NOISE_TEXTURE_GENERATOR_DEFINITION } from './noise-texture-generator.definition';
import { renderNoiseTexturePng } from './noise-texture-generator.logic';

@Component({
  selector: 'fx-feat-noise-texture-generator',
  standalone: true,
  imports: [FormsModule, AtralumeButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './noise-texture-generator.component.html',
  styleUrl: './noise-texture-generator.component.scss',
})
export class NoiseTextureGeneratorComponent implements OnInit, OnDestroy {
  readonly definition = NOISE_TEXTURE_GENERATOR_DEFINITION;

  readonly width = signal(512);
  readonly height = signal(512);
  readonly baseHex = signal('#1e293b');
  readonly intensity = signal(0.32);
  readonly monochrome = signal(true);
  readonly seed = signal(1337);

  readonly previewUrl = signal<string | null>(null);
  readonly outputBlob = signal<Blob | null>(null);

  async ngOnInit(): Promise<void> {
    await this.render();
  }

  async render(): Promise<void> {
    const blob = await renderNoiseTexturePng({
      width: this.width(),
      height: this.height(),
      baseHex: this.baseHex(),
      intensity: this.intensity(),
      monochrome: this.monochrome(),
      seed: this.seed(),
    });
    this.revokeUrl();
    this.previewUrl.set(URL.createObjectURL(blob));
    this.outputBlob.set(blob);
  }

  async randomize(): Promise<void> {
    this.seed.set(Math.floor(Math.random() * 99999) + 1);
    await this.render();
  }

  downloadPng(): void {
    const blob = this.outputBlob();
    if (!blob) return;
    triggerBlobDownload(blob, `noise-texture-${this.width()}x${this.height()}.png`);
  }

  ngOnDestroy(): void {
    this.revokeUrl();
  }

  private revokeUrl(): void {
    if (this.previewUrl()) {
      URL.revokeObjectURL(this.previewUrl()!);
      this.previewUrl.set(null);
    }
  }
}
