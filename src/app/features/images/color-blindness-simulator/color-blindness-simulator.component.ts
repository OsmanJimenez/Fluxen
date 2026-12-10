import { ChangeDetectionStrategy, Component, OnDestroy, computed, signal } from '@angular/core';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { replaceExtension, triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { COLOR_BLINDNESS_SIMULATOR_DEFINITION } from './color-blindness-simulator.definition';
import {
  CVD_TEST_PALETTE,
  CvdType,
  simulateCvdHex,
  simulateCvdImage,
} from './color-blindness-simulator.logic';

@Component({
  selector: 'fx-feat-color-blindness-simulator',
  standalone: true,
  imports: [AtralumeButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './color-blindness-simulator.component.html',
  styleUrl: './color-blindness-simulator.component.scss',
})
export class ColorBlindnessSimulatorComponent implements OnDestroy {
  readonly definition = COLOR_BLINDNESS_SIMULATOR_DEFINITION;
  readonly basePalette = CVD_TEST_PALETTE;

  readonly mode = signal<CvdType>('deuteranopia');
  readonly sourceFile = signal<File | null>(null);
  readonly origUrl = signal<string | null>(null);
  readonly simUrl = signal<string | null>(null);
  readonly outputBlob = signal<Blob | null>(null);

  readonly simulatedPalette = computed(() =>
    this.basePalette.map((hex) => ({
      original: hex,
      simulated: simulateCvdHex(hex, this.mode()),
    })),
  );

  async onFileSelected(event: Event): Promise<void> {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    this.revokeAll();
    this.sourceFile.set(file);
    this.origUrl.set(URL.createObjectURL(file));
    input.value = '';
    await this.render();
  }

  async setMode(next: CvdType): Promise<void> {
    this.mode.set(next);
    if (this.sourceFile()) await this.render();
  }

  async render(): Promise<void> {
    const file = this.sourceFile();
    if (!file) return;
    const blob = await simulateCvdImage(file, this.mode());
    if (this.simUrl()) URL.revokeObjectURL(this.simUrl()!);
    this.simUrl.set(URL.createObjectURL(blob));
    this.outputBlob.set(blob);
  }

  download(): void {
    const blob = this.outputBlob();
    const file = this.sourceFile();
    if (!blob || !file) return;
    triggerBlobDownload(blob, replaceExtension(file.name, `${this.mode()}.png`));
  }

  ngOnDestroy(): void {
    this.revokeAll();
  }

  private revokeAll(): void {
    if (this.origUrl()) URL.revokeObjectURL(this.origUrl()!);
    if (this.simUrl()) URL.revokeObjectURL(this.simUrl()!);
    this.origUrl.set(null);
    this.simUrl.set(null);
  }
}
