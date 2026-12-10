import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { QR_GENERATOR_DEFINITION } from './qr-generator.definition';
import { DomSanitizer } from '@angular/platform-browser';
import { inject } from '@angular/core';
import { QrEccLevel } from '../../../infrastructure/utilities/qr-encoder';
import { triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { buildQrSvg } from './qr-generator.logic';
@Component({
  selector: 'fx-qr-generator',
  standalone: true,
  imports: [FormsModule, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  templateUrl: './qr-generator.component.html',
  styleUrl: './qr-generator.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class QrGeneratorComponent {
  readonly def = QR_GENERATOR_DEFINITION;
  private readonly sanitizer = inject(DomSanitizer);
  readonly text = signal('https://osmanjimenez.github.io/Fluxen/');
  readonly ecc = signal<QrEccLevel>('M');
  readonly fg = signal('#0f172a');
  readonly bg = signal('#ffffff');
  readonly qr = computed(() => buildQrSvg(this.text(), this.ecc(), this.fg(), this.bg()));
  readonly safeSvg = computed(() => this.sanitizer.bypassSecurityTrustHtml(this.qr().svg));
  downloadSvg() { if (this.qr().svg) triggerBlobDownload(new Blob([this.qr().svg], { type: 'image/svg+xml' }), 'fluxen-qr.svg'); }
}
