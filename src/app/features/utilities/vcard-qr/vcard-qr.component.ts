import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { VCARD_QR_DEFINITION } from './vcard-qr.definition';
import { DomSanitizer } from '@angular/platform-browser';
import { inject } from '@angular/core';
import { triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { buildVCardQr } from './vcard-qr.logic';
@Component({
  selector: 'fx-vcard-qr',
  standalone: true,
  imports: [FormsModule, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  templateUrl: './vcard-qr.component.html',
  styleUrl: './vcard-qr.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class VcardQrComponent {
  readonly def = VCARD_QR_DEFINITION;
  private readonly sanitizer = inject(DomSanitizer);
  readonly fullName = signal('Ada Lovelace');
  readonly org = signal('Analytical Engine Lab');
  readonly phone = signal('+1 555 0100');
  readonly email = signal('ada@example.com');
  readonly url = signal('https://example.com');
  readonly qr = computed(() => buildVCardQr({ fullName: this.fullName(), org: this.org(), phone: this.phone(), email: this.email(), url: this.url() }));
  readonly safeSvg = computed(() => this.sanitizer.bypassSecurityTrustHtml(this.qr().svg));
  downloadSvg() { if (this.qr().svg) triggerBlobDownload(new Blob([this.qr().svg], { type: 'image/svg+xml' }), 'vcard-qr.svg'); }
}
