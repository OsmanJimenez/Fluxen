import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { AUDIO_INSPECTOR_DEFINITION } from './audio-inspector.definition';
import { AudioInspectorReport, inspectAudioFile } from './audio-inspector.logic';

@Component({
  selector: 'fx-feat-audio-inspector',
  standalone: true,
  imports: [FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './audio-inspector.component.html',
  styleUrl: './audio-inspector.component.scss',
})
export class AudioInspectorComponent {
  readonly definition = AUDIO_INSPECTOR_DEFINITION;
  readonly report = signal<AudioInspectorReport | null>(null);
  readonly errorMessage = signal<string | null>(null);

  async onFile(e: Event): Promise<void> {
    const i = e.target as HTMLInputElement;
    const f = i.files?.[0];
    if (!f) return;
    this.errorMessage.set(null);
    try { this.report.set(await inspectAudioFile(f)); }
    catch (err) { this.errorMessage.set(err instanceof Error ? err.message : 'No se pudo analizar el audio.'); }
    finally { i.value = ''; }
  }
}
