import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { EAN_BARCODE_DEFINITION } from './ean-barcode.definition';
import { DomSanitizer } from '@angular/platform-browser';
import { inject } from '@angular/core';
import { BarcodeFormat } from '../../../infrastructure/utilities/barcode-encoder';
import { triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { generateBarcodeSvg } from './ean-barcode.logic';
@Component({
  selector: 'fx-ean-barcode',
  standalone: true,
  imports: [FormsModule, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  templateUrl: './ean-barcode.component.html',
  styleUrl: './ean-barcode.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EanBarcodeComponent {
  readonly def = EAN_BARCODE_DEFINITION;
  private readonly sanitizer = inject(DomSanitizer);
  readonly value = signal('590123412345');
  readonly format = signal<BarcodeFormat>('ean13');
  readonly out = computed(() => generateBarcodeSvg(this.value(), this.format()));
  readonly safeSvg = computed(() => this.sanitizer.bypassSecurityTrustHtml(this.out().result?.svg ?? ''));
  downloadSvg() { const svg = this.out().result?.svg; if (svg) triggerBlobDownload(new Blob([svg], { type: 'image/svg+xml' }), 'ean-barcode.svg'); }
}
