import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { QR_SCANNER_DEFINITION } from './qr-scanner.definition';
import { isBarcodeDetectorSupported, scanQrFromImageFile } from './qr-scanner.logic';
@Component({
  selector: 'fx-qr-scanner',
  standalone: true,
  imports: [FormsModule, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  templateUrl: './qr-scanner.component.html',
  styleUrl: './qr-scanner.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class QrScannerComponent {
  readonly def = QR_SCANNER_DEFINITION;
  readonly supported = isBarcodeDetectorSupported();
  readonly results = signal<string[]>([]);
  readonly status = signal('Sube una imagen o captura con un código QR para decodificarlo localmente.');
  async onFile(ev: Event) {
    const file = (ev.target as HTMLInputElement).files?.[0];
    if (!file) return;
    const res = await scanQrFromImageFile(file);
    this.results.set(res.values);
    this.status.set(res.message);
  }
}
