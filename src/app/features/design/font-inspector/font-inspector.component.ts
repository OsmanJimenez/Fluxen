import { ChangeDetectionStrategy, Component, OnDestroy, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { FONT_INSPECTOR_DEFINITION } from './font-inspector.definition';
import {
  FontMetadata,
  GLYPH_GROUPS,
  WATERFALL_SIZES,
  inspectFontBinary,
} from './font-inspector.logic';

@Component({
  selector: 'fx-feat-font-inspector',
  standalone: true,
  imports: [FormsModule, AtralumeBadge, AtralumeButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './font-inspector.component.html',
  styleUrl: './font-inspector.component.scss',
})
export class FontInspectorComponent implements OnDestroy {
  readonly definition = FONT_INSPECTOR_DEFINITION;
  readonly waterfallSizes = WATERFALL_SIZES;
  readonly glyphGroups = GLYPH_GROUPS;

  readonly metadata = signal<FontMetadata | null>(null);
  readonly loadedFamily = signal<string>('system-ui, -apple-system, sans-serif');
  readonly errorMessage = signal<string | null>(null);

  readonly previewText = signal('El veloz murciélago hindú comía feliz cardillo y kiwi. 0123456789');
  readonly fontSizePx = signal(36);
  readonly letterSpacingEm = signal(0);
  readonly lineHeight = signal(1.3);
  readonly activeTab = signal<'specimen' | 'waterfall' | 'glyphs'>('specimen');

  private activeFace: FontFace | null = null;

  readonly formattedSize = computed(() => {
    const meta = this.metadata();
    if (!meta) return '';
    return meta.byteSize >= 1024
      ? `${(meta.byteSize / 1024).toFixed(1)} KB`
      : `${meta.byteSize} B`;
  });

  async onFileSelected(event: Event): Promise<void> {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;

    this.errorMessage.set(null);
    try {
      const buffer = await file.arrayBuffer();
      const meta = inspectFontBinary(buffer, file.name);
      this.metadata.set(meta);

      if (typeof FontFace !== 'undefined' && typeof document !== 'undefined' && 'fonts' in document) {
        this.unloadCurrentFace();
        const familyId = `fx-local-font-${Date.now()}`;
        const face = new FontFace(familyId, buffer);
        const loaded = await face.load();
        document.fonts.add(loaded);
        this.activeFace = loaded;
        this.loadedFamily.set(`"${familyId}", sans-serif`);
      }
    } catch (err) {
      this.errorMessage.set(
        err instanceof Error ? err.message : 'No se pudo cargar o inspeccionar la fuente.',
      );
    } finally {
      input.value = '';
    }
  }

  resetFont(): void {
    this.unloadCurrentFace();
    this.metadata.set(null);
    this.loadedFamily.set('system-ui, -apple-system, sans-serif');
    this.errorMessage.set(null);
  }

  ngOnDestroy(): void {
    this.unloadCurrentFace();
  }

  private unloadCurrentFace(): void {
    if (this.activeFace && typeof document !== 'undefined' && 'fonts' in document) {
      document.fonts.delete(this.activeFace);
      this.activeFace = null;
    }
  }
}
