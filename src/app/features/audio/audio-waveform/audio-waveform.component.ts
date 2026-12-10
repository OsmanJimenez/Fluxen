import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { AUDIO_WAVEFORM_DEFINITION } from './audio-waveform.definition';
import { buildWaveformSvgFromAudio } from './audio-waveform.logic';

@Component({
  selector: 'fx-feat-audio-waveform',
  standalone: true,
  imports: [AtralumeButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './audio-waveform.component.html',
  styleUrl: './audio-waveform.component.scss',
})
export class AudioWaveformComponent {
  private readonly sanitizer = inject(DomSanitizer);
  readonly definition = AUDIO_WAVEFORM_DEFINITION;
  readonly svgMarkup = signal('');
  readonly safeSvg = computed(() => this.sanitizer.bypassSecurityTrustHtml(this.svgMarkup()));
  readonly errorMessage = signal<string | null>(null);

  async onFile(e: Event): Promise<void> {
    const i = e.target as HTMLInputElement;
    const f = i.files?.[0];
    if (!f) return;
    this.errorMessage.set(null);
    try { this.svgMarkup.set(await buildWaveformSvgFromAudio(f, 120)); }
    catch (err) { this.errorMessage.set(err instanceof Error ? err.message : 'Error al generar forma de onda.'); }
    finally { i.value = ''; }
  }

  downloadSvg(): void {
    if (this.svgMarkup()) triggerBlobDownload(new Blob([this.svgMarkup()], { type: 'image/svg+xml' }), 'waveform.svg');
  }
}
