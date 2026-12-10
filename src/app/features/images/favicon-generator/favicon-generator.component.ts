import { ChangeDetectionStrategy, Component, OnDestroy, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { FAVICON_GENERATOR_DEFINITION } from './favicon-generator.definition';
import {
  FAVICON_TARGETS,
  buildFaviconHtmlTags,
  generateFaviconBundleZip,
} from './favicon-generator.logic';

@Component({
  selector: 'fx-feat-favicon-generator',
  standalone: true,
  imports: [FormsModule, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './favicon-generator.component.html',
  styleUrl: './favicon-generator.component.scss',
})
export class FaviconGeneratorComponent implements OnDestroy {
  readonly definition = FAVICON_GENERATOR_DEFINITION;
  readonly targets = FAVICON_TARGETS;

  readonly sourceFile = signal<File | null>(null);
  readonly previewUrl = signal<string | null>(null);
  readonly appName = signal('Mi Sitio Web');
  readonly themeColor = signal('#2563eb');
  readonly bgColor = signal('#ffffff');
  readonly busy = signal(false);
  readonly errorMessage = signal<string | null>(null);

  readonly htmlSnippet = computed(() => buildFaviconHtmlTags(this.themeColor()));

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    this.revokeUrl();
    this.sourceFile.set(file);
    this.previewUrl.set(URL.createObjectURL(file));
    this.errorMessage.set(null);
    input.value = '';
  }

  async downloadZip(): Promise<void> {
    const file = this.sourceFile();
    if (!file) return;
    this.busy.set(true);
    this.errorMessage.set(null);
    try {
      const zip = await generateFaviconBundleZip(
        file,
        this.appName(),
        this.themeColor(),
        this.bgColor(),
      );
      triggerBlobDownload(zip, 'favicon-package.zip');
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'Error al generar el paquete de favicons.');
    } finally {
      this.busy.set(false);
    }
  }

  clear(): void {
    this.revokeUrl();
    this.sourceFile.set(null);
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
