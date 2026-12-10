import { ChangeDetectionStrategy, Component, OnDestroy, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { APP_ICON_GENERATOR_DEFINITION } from './app-icon-generator.definition';
import { filterIconSpecs, generateAppIconsZip } from './app-icon-generator.logic';

@Component({
  selector: 'fx-feat-app-icon-generator',
  standalone: true,
  imports: [FormsModule, AtralumeBadge, AtralumeButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './app-icon-generator.component.html',
  styleUrl: './app-icon-generator.component.scss',
})
export class AppIconGeneratorComponent implements OnDestroy {
  readonly definition = APP_ICON_GENERATOR_DEFINITION;

  readonly sourceFile = signal<File | null>(null);
  readonly previewUrl = signal<string | null>(null);
  readonly includeIos = signal(true);
  readonly includeAndroid = signal(true);
  readonly fillBg = signal(true);
  readonly bgColor = signal('#ffffff');
  readonly paddingPct = signal(8);
  readonly busy = signal(false);
  readonly errorMessage = signal<string | null>(null);

  readonly activeSpecs = computed(() =>
    filterIconSpecs(this.includeIos(), this.includeAndroid()),
  );

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    this.revokeUrl();
    this.sourceFile.set(file);
    this.previewUrl.set(URL.createObjectURL(file));
    this.errorMessage.set(null);
    input.value = '';
  }

  async downloadPack(): Promise<void> {
    const file = this.sourceFile();
    if (!file) return;
    this.busy.set(true);
    this.errorMessage.set(null);
    try {
      const { zipBlob } = await generateAppIconsZip(file, {
        includeIos: this.includeIos(),
        includeAndroid: this.includeAndroid(),
        paddingPct: this.paddingPct(),
        bgColor: this.bgColor(),
        fillBg: this.fillBg(),
      });
      triggerBlobDownload(zipBlob, 'app-icons-pack.zip');
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'Error al generar el paquete de iconos.');
    } finally {
      this.busy.set(false);
    }
  }

  clear(): void {
    this.revokeUrl();
    this.sourceFile.set(null);
  }

  ngOnDestroy(): void {
    this.revokeUrl();
  }

  private revokeUrl(): void {
    if (this.previewUrl()) {
      URL.revokeObjectURL(this.previewUrl()!);
      this.previewUrl.set(null);
    }
  }
}
