import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { UPC_BARCODE_DEFINITION } from './upc-barcode.definition';
import { DomSanitizer } from '@angular/platform-browser';
import { inject } from '@angular/core';
import { BarcodeFormat } from '../../../infrastructure/utilities/barcode-encoder';
import { triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { generateBarcodeSvg } from './upc-barcode.logic';
@Component({
  selector: 'fx-upc-barcode',
  standalone: true,
  imports: [FormsModule, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  templateUrl: './upc-barcode.component.html',
  styleUrl: './upc-barcode.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UpcBarcodeComponent {
  readonly def = UPC_BARCODE_DEFINITION;
  private readonly sanitizer = inject(DomSanitizer);
  readonly value = signal('03600029145');
  readonly format = signal<BarcodeFormat>('upca');
  readonly out = computed(() => generateBarcodeSvg(this.value(), this.format()));
  readonly safeSvg = computed(() => this.sanitizer.bypassSecurityTrustHtml(this.out().result?.svg ?? ''));
  downloadSvg() { const svg = this.out().result?.svg; if (svg) triggerBlobDownload(new Blob([svg], { type: 'image/svg+xml' }), 'upc-barcode.svg'); }
}
