import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { BARCODE_GENERATOR_DEFINITION } from './barcode-generator.definition';
import { DomSanitizer } from '@angular/platform-browser';
import { inject } from '@angular/core';
import { BarcodeFormat } from '../../../infrastructure/utilities/barcode-encoder';
import { triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { generateBarcodeSvg } from './barcode-generator.logic';
@Component({
  selector: 'fx-barcode-generator',
  standalone: true,
  imports: [FormsModule, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  templateUrl: './barcode-generator.component.html',
  styleUrl: './barcode-generator.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BarcodeGeneratorComponent {
  readonly def = BARCODE_GENERATOR_DEFINITION;
  private readonly sanitizer = inject(DomSanitizer);
  readonly value = signal('FLUXEN-2026');
  readonly format = signal<BarcodeFormat>('code128');
  readonly out = computed(() => generateBarcodeSvg(this.value(), this.format()));
  readonly safeSvg = computed(() => this.sanitizer.bypassSecurityTrustHtml(this.out().result?.svg ?? ''));
  downloadSvg() { const svg = this.out().result?.svg; if (svg) triggerBlobDownload(new Blob([svg], { type: 'image/svg+xml' }), 'barcode-generator.svg'); }
}
