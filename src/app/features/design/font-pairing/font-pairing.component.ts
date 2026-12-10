import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { FONT_PAIRING_DEFINITION } from './font-pairing.definition';
import {
  FONT_PAIR_PRESETS,
  FONT_STACKS,
  FontPairPreset,
  buildFontPairingCss,
  findFontStack,
} from './font-pairing.logic';

@Component({
  selector: 'fx-feat-font-pairing',
  standalone: true,
  imports: [FormsModule, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './font-pairing.component.html',
  styleUrl: './font-pairing.component.scss',
})
export class FontPairingComponent {
  readonly definition = FONT_PAIRING_DEFINITION;
  readonly stacks = FONT_STACKS;
  readonly presets = FONT_PAIR_PRESETS;

  readonly headingId = signal('editorial-serif');
  readonly bodyId = signal('system-sans');
  readonly headingWeight = signal(700);
  readonly headingSizePx = signal(40);
  readonly bodySizePx = signal(16);
  readonly lineHeight = signal(1.65);
  readonly headingTrackingEm = signal(-0.02);
  readonly darkPreview = signal(false);

  readonly sampleHeading = signal('La tipografía define el tono antes de leer la primera palabra.');
  readonly sampleBody = signal(
    'Combinar una familia con carácter en los encabezados y una fuente limpia de alta legibilidad en el cuerpo crea jerarquía visual inmediata sin sobrecargar la interfaz.',
  );

  readonly headingStack = computed(() => findFontStack(this.headingId()));
  readonly bodyStack = computed(() => findFontStack(this.bodyId()));

  readonly cssOutput = computed(() =>
    buildFontPairingCss({
      headingStack: this.headingStack().stack,
      bodyStack: this.bodyStack().stack,
      headingWeight: this.headingWeight(),
      headingSizePx: this.headingSizePx(),
      bodySizePx: this.bodySizePx(),
      lineHeight: this.lineHeight(),
      headingTrackingEm: this.headingTrackingEm(),
    }),
  );

  applyPreset(preset: FontPairPreset): void {
    this.headingId.set(preset.headingId);
    this.bodyId.set(preset.bodyId);
    this.headingWeight.set(preset.headingWeight);
    this.headingTrackingEm.set(preset.headingTrackingEm);
  }

  swapFonts(): void {
    const h = this.headingId();
    this.headingId.set(this.bodyId());
    this.bodyId.set(h);
  }
}
