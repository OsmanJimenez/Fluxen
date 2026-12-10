import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { PALETTE_GENERATOR_DEFINITION } from './palette-generator.definition';
import {
  HarmonyMode,
  formatPaletteCss,
  generateHarmony,
  generateTintShadeScale,
} from './palette-generator.logic';

@Component({
  selector: 'fx-feat-palette-generator',
  standalone: true,
  imports: [FormsModule, AtralumeBadge, AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './palette-generator.component.html',
  styleUrl: './palette-generator.component.scss',
})
export class PaletteGeneratorComponent {
  readonly definition = PALETTE_GENERATOR_DEFINITION;

  readonly baseHex = signal('#2563eb');
  readonly harmonyMode = signal<HarmonyMode>('analogous');
  readonly tokenName = signal('brand');

  readonly paletteState = computed(() => {
    try {
      const harmony = generateHarmony(this.baseHex(), this.harmonyMode());
      const scale = generateTintShadeScale(this.baseHex());
      const css = formatPaletteCss(scale, this.tokenName());
      return { harmony, scale, css, error: null };
    } catch (err) {
      return {
        harmony: [],
        scale: [],
        css: '',
        error: err instanceof Error ? err.message : 'Color inválido.',
      };
    }
  });

  readonly harmony = computed(() => this.paletteState().harmony);
  readonly scale = computed(() => this.paletteState().scale);
  readonly cssOutput = computed(() => this.paletteState().css);
  readonly errorMessage = computed(() => this.paletteState().error);
}
