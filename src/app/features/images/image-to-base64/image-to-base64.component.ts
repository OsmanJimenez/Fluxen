import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { IMAGE_TO_BASE64_DEFINITION } from './image-to-base64.definition';
import {
  Base64ImageOutput,
  encodeFileToBase64,
} from './image-to-base64.logic';

@Component({
  selector: 'fx-feat-image-to-base64',
  standalone: true,
  imports: [AtralumeBadge, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './image-to-base64.component.html',
  styleUrl: './image-to-base64.component.scss',
})
export class ImageToBase64Component {
  readonly definition = IMAGE_TO_BASE64_DEFINITION;

  readonly output = signal<Base64ImageOutput | null>(null);
  readonly activeFormat = signal<'dataUri' | 'raw' | 'html' | 'css'>('dataUri');
  readonly errorMessage = signal<string | null>(null);

  readonly displayedCode = computed(() => {
    const out = this.output();
    if (!out) return '';
    switch (this.activeFormat()) {
      case 'raw':
        return out.rawBase64;
      case 'html':
        return out.htmlTag;
      case 'css':
        return out.cssRule;
      default:
        return out.dataUri;
    }
  });

  async onFileSelected(event: Event): Promise<void> {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    this.errorMessage.set(null);
    try {
      this.output.set(await encodeFileToBase64(file));
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'Error al codificar a Base64.');
    } finally {
      input.value = '';
    }
  }

  clear(): void {
    this.output.set(null);
    this.errorMessage.set(null);
  }
}
