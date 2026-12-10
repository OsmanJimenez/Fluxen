import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { OG_IMAGE_MAKER_DEFINITION } from './og-image-maker.definition';
import { DomSanitizer } from '@angular/platform-browser';
import { inject } from '@angular/core';
import { triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { renderOgSvg } from './og-image-maker.logic';
@Component({
  selector: 'fx-og-image-maker',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, AtralumeButton, AtralumeCopyButton],
  templateUrl: './og-image-maker.component.html',
  styleUrl: './og-image-maker.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OgImageMakerComponent {
  readonly def = OG_IMAGE_MAKER_DEFINITION;
  private readonly sanitizer = inject(DomSanitizer);
  readonly title = signal('Fluxen Digital Toolkit');
  readonly subtitle = signal('540+ herramientas locales en tu navegador');
  readonly bg = signal('#0f172a');
  readonly accent = signal('#38bdf8');
  readonly svg = computed(() => renderOgSvg(this.title(), this.subtitle(), this.bg(), this.accent()));
  readonly safeSvg = computed(() => this.sanitizer.bypassSecurityTrustHtml(this.svg()));
  downloadSvg() { triggerBlobDownload(new Blob([this.svg()], { type: 'image/svg+xml' }), 'og-image-1200x630.svg'); }
}
