import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MediaInspectionMetadata } from '../../../infrastructure/media/video-pipeline';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { VIDEO_INSPECTOR_DEFINITION } from './video-inspector.definition';
import { inspectVideoFile } from './video-inspector.logic';

@Component({
  selector: 'fx-feat-video-inspector',
  standalone: true,
  imports: [FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './video-inspector.component.html',
  styleUrl: './video-inspector.component.scss',
})
export class VideoInspectorComponent {
  readonly definition = VIDEO_INSPECTOR_DEFINITION;
  readonly meta = signal<MediaInspectionMetadata | null>(null);
  readonly errorMessage = signal<string | null>(null);

  async onFile(e: Event): Promise<void> {
    const i = e.target as HTMLInputElement;
    const f = i.files?.[0];
    if (!f) return;
    this.errorMessage.set(null);
    try { this.meta.set(await inspectVideoFile(f)); }
    catch (err) { this.errorMessage.set(err instanceof Error ? err.message : 'No se pudo inspeccionar el video.'); }
    finally { i.value = ''; }
  }
}
