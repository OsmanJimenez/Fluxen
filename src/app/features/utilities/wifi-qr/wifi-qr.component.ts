import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { WIFI_QR_DEFINITION } from './wifi-qr.definition';
import { DomSanitizer } from '@angular/platform-browser';
import { inject } from '@angular/core';
import { triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { buildWifiQr } from './wifi-qr.logic';
@Component({
  selector: 'fx-wifi-qr',
  standalone: true,
  imports: [FormsModule, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  templateUrl: './wifi-qr.component.html',
  styleUrl: './wifi-qr.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WifiQrComponent {
  readonly def = WIFI_QR_DEFINITION;
  private readonly sanitizer = inject(DomSanitizer);
  readonly ssid = signal('Fluxen-Guest');
  readonly password = signal('clave-segura-2026');
  readonly encryption = signal<'WPA' | 'WEP' | 'nopass'>('WPA');
  readonly hidden = signal(false);
  readonly qr = computed(() => buildWifiQr(this.ssid(), this.password(), this.encryption(), this.hidden()));
  readonly safeSvg = computed(() => this.sanitizer.bypassSecurityTrustHtml(this.qr().svg));
  downloadSvg() { if (this.qr().svg) triggerBlobDownload(new Blob([this.qr().svg], { type: 'image/svg+xml' }), 'wifi-qr.svg'); }
}
