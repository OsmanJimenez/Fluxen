import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  ElementRef,
  input,
  OnDestroy,
  signal,
  viewChild,
} from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { triggerBlobDownload } from '../../infrastructure/files/file-download';
import {
  CanvasOutputFormat,
  DecodedImageHandle,
  decodeImageFile,
} from '../../infrastructure/images/canvas-io';
import {
  exportSocialCanvasBlob,
  renderSocialCanvas,
  SocialCanvasPreset,
  SocialFitMode,
} from '../../infrastructure/images/social-canvas';

@Component({
  selector: 'fx-social-canvas-studio',
  standalone: true,
  imports: [AtralumeBadge, AtralumeButton],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './social-canvas-studio.component.html',
  styleUrl: './social-canvas-studio.component.scss',
})
export class SocialCanvasStudioComponent implements AfterViewInit, OnDestroy {
  readonly presets = input.required<readonly SocialCanvasPreset[]>();
  readonly exportPrefix = input<string>('social-image');
  readonly allowTextOverlay = input<boolean>(true);
  readonly allowRingBorder = input<boolean>(false);

  readonly canvasRef = viewChild<ElementRef<HTMLCanvasElement>>('previewCanvas');

  readonly selectedPresetId = signal<string>('');
  readonly loadedImage = signal<DecodedImageHandle | null>(null);
  readonly loadedFileName = signal<string | null>(null);
  readonly fitMode = signal<SocialFitMode>('cover');
  readonly zoom = signal(1);
  readonly panX = signal(0);
  readonly panY = signal(0);
  readonly bgStart = signal('#0f172a');
  readonly bgEnd = signal('#1d4ed8');
  readonly headline = signal('');
  readonly subtitle = signal('');
  readonly textColor = signal('#ffffff');
  readonly ringColor = signal('#38bdf8');
  readonly ringWidth = signal(16);
  readonly showGuides = signal(true);
  readonly outputFormat = signal<CanvasOutputFormat>('png');
  readonly busy = signal(false);
  readonly errorMessage = signal<string | null>(null);

  readonly activePreset = computed<SocialCanvasPreset>(() => {
    const list = this.presets();
    const id = this.selectedPresetId();
    return list.find((p) => p.id === id) ?? list[0];
  });

  readonly hasGuides = computed(() => {
    const p = this.activePreset();
    return (p.safeRects?.length ?? 0) > 0 || (p.safeCircles?.length ?? 0) > 0;
  });

  private initializedDefaults = false;

  constructor() {
    effect(() => {
      const preset = this.activePreset();
      if (!this.initializedDefaults && preset) {
        this.initializedDefaults = true;
        if (preset.defaultBgStart) this.bgStart.set(preset.defaultBgStart);
        if (preset.defaultBgEnd) this.bgEnd.set(preset.defaultBgEnd);
        if (preset.defaultHeadline) this.headline.set(preset.defaultHeadline);
        if (preset.defaultSubtitle) this.subtitle.set(preset.defaultSubtitle);
      }
    });

    effect(() => {
      const canvas = this.canvasRef()?.nativeElement;
      const preset = this.activePreset();
      if (!canvas || !preset) return;
      renderSocialCanvas(
        canvas,
        this.loadedImage(),
        {
          preset,
          fitMode: this.fitMode(),
          zoom: this.zoom(),
          panX: this.panX(),
          panY: this.panY(),
          bgStart: this.bgStart(),
          bgEnd: this.bgEnd(),
          headline: this.headline(),
          subtitle: this.subtitle(),
          textColor: this.textColor(),
          ringColor: this.ringColor(),
          ringWidth: this.allowRingBorder() ? this.ringWidth() : 0,
          showGuides: this.showGuides(),
        },
        true,
      );
    });
  }

  ngAfterViewInit(): void {
    const canvas = this.canvasRef()?.nativeElement;
    const preset = this.activePreset();
    if (!canvas || !preset) return;
    renderSocialCanvas(
      canvas,
      this.loadedImage(),
      {
        preset,
        fitMode: this.fitMode(),
        zoom: this.zoom(),
        panX: this.panX(),
        panY: this.panY(),
        bgStart: this.bgStart(),
        bgEnd: this.bgEnd(),
        headline: this.headline(),
        subtitle: this.subtitle(),
        textColor: this.textColor(),
        ringColor: this.ringColor(),
        ringWidth: this.allowRingBorder() ? this.ringWidth() : 0,
        showGuides: this.showGuides(),
      },
      true,
    );
  }

  async onFileSelected(event: Event): Promise<void> {
    const inputEl = event.target as HTMLInputElement;
    const file = inputEl.files?.[0];
    if (!file) return;
    this.errorMessage.set(null);
    try {
      const decoded = await decodeImageFile(file);
      this.loadedImage()?.dispose();
      this.loadedImage.set(decoded);
      this.loadedFileName.set(file.name);
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'No se pudo cargar la imagen.');
    } finally {
      inputEl.value = '';
    }
  }

  async download(): Promise<void> {
    const preset = this.activePreset();
    if (!preset) return;
    this.busy.set(true);
    this.errorMessage.set(null);
    try {
      const fmt = this.outputFormat();
      const blob = await exportSocialCanvasBlob(
        this.loadedImage(),
        {
          preset,
          fitMode: this.fitMode(),
          zoom: this.zoom(),
          panX: this.panX(),
          panY: this.panY(),
          bgStart: this.bgStart(),
          bgEnd: this.bgEnd(),
          headline: this.headline(),
          subtitle: this.subtitle(),
          textColor: this.textColor(),
          ringColor: this.ringColor(),
          ringWidth: this.allowRingBorder() ? this.ringWidth() : 0,
          showGuides: false,
        },
        fmt,
      );
      triggerBlobDownload(blob, `${this.exportPrefix()}-${preset.width}x${preset.height}.${fmt}`);
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'Error al exportar la imagen.');
    } finally {
      this.busy.set(false);
    }
  }

  onNumInput(target: { set(v: number): void }, event: Event): void {
    const val = Number((event.target as HTMLInputElement).value);
    if (Number.isFinite(val)) target.set(val);
  }

  onStrInput(target: { set(v: string): void }, event: Event): void {
    target.set((event.target as HTMLInputElement | HTMLSelectElement).value);
  }

  onFitChange(event: Event): void {
    this.fitMode.set((event.target as HTMLSelectElement).value as SocialFitMode);
  }

  onFormatChange(event: Event): void {
    this.outputFormat.set((event.target as HTMLSelectElement).value as CanvasOutputFormat);
  }

  clearImage(): void {
    this.loadedImage()?.dispose();
    this.loadedImage.set(null);
    this.loadedFileName.set(null);
  }

  ngOnDestroy(): void {
    this.loadedImage()?.dispose();
  }
}
