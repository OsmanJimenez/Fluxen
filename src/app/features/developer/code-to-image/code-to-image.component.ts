import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { CODE_TO_IMAGE_DEFINITION } from './code-to-image.definition';
import { DomSanitizer } from '@angular/platform-browser';
import { inject } from '@angular/core';
import { triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { renderCodeCardSvg } from './code-to-image.logic';
@Component({
  selector: 'fx-code-to-image',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, AtralumeButton, AtralumeCopyButton],
  templateUrl: './code-to-image.component.html',
  styleUrl: './code-to-image.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CodeToImageComponent {
  readonly def = CODE_TO_IMAGE_DEFINITION;
  private readonly sanitizer = inject(DomSanitizer);
  readonly title = signal('fluxen.ts');
  readonly code = signal('export const sum = (a: number, b: number) => a + b;\nconsole.log(sum(20, 22));');
  readonly bg = signal('#0f172a');
  readonly svg = computed(() => renderCodeCardSvg(this.code(), this.title(), this.bg()));
  readonly safeSvg = computed(() => this.sanitizer.bypassSecurityTrustHtml(this.svg()));
  downloadSvg() { triggerBlobDownload(new Blob([this.svg()], { type: 'image/svg+xml' }), 'code-snippet.svg'); }
}
