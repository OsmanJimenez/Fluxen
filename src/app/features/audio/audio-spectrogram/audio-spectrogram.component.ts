import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { AUDIO_SPECTROGRAM_DEFINITION } from './audio-spectrogram.definition';
import { analyzeAudioSpectrum, SpectrogramAnalysis } from './audio-spectrogram.logic';

@Component({
  selector: 'fx-feat-audio-spectrogram',
  standalone: true,
  imports: [AtralumeBadge, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './audio-spectrogram.component.html',
  styleUrl: './audio-spectrogram.component.scss',
})
export class AudioSpectrogramComponent {
  private readonly sanitizer = inject(DomSanitizer);
  readonly definition = AUDIO_SPECTROGRAM_DEFINITION;
  readonly result = signal<SpectrogramAnalysis | null>(null);
  readonly safeSvg = computed(() => this.sanitizer.bypassSecurityTrustHtml(this.result()?.spectrumSvg ?? ''));
  readonly errorMessage = signal<string | null>(null);

  async onFile(e: Event): Promise<void> {
    const i = e.target as HTMLInputElement;
    const f = i.files?.[0];
    if (!f) return;
    this.errorMessage.set(null);
    try { this.result.set(await analyzeAudioSpectrum(f)); }
    catch (err) { this.errorMessage.set(err instanceof Error ? err.message : 'Error al calcular espectro.'); }
    finally { i.value = ''; }
  }
}
