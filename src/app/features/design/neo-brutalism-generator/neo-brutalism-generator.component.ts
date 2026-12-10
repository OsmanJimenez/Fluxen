import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { NEO_BRUTALISM_GENERATOR_DEFINITION } from './neo-brutalism-generator.definition';
import {
  NEO_BRUTAL_PRESETS,
  NeoBrutalPreset,
  buildNeoBrutalStyles,
} from './neo-brutalism-generator.logic';

@Component({
  selector: 'fx-feat-neo-brutalism-generator',
  standalone: true,
  imports: [FormsModule, AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './neo-brutalism-generator.component.html',
  styleUrl: './neo-brutalism-generator.component.scss',
})
export class NeoBrutalismGeneratorComponent {
  readonly definition = NEO_BRUTALISM_GENERATOR_DEFINITION;
  readonly presets = NEO_BRUTAL_PRESETS;

  readonly surfaceHex = signal('#fde047');
  readonly inkHex = signal('#0f172a');
  readonly borderPx = signal(3);
  readonly shadowX = signal(6);
  readonly shadowY = signal(6);
  readonly radiusPx = signal(6);
  readonly tactileHover = signal(true);

  readonly styles = computed(() =>
    buildNeoBrutalStyles({
      surfaceHex: this.surfaceHex(),
      inkHex: this.inkHex(),
      borderPx: this.borderPx(),
      shadowX: this.shadowX(),
      shadowY: this.shadowY(),
      radiusPx: this.radiusPx(),
      tactileHover: this.tactileHover(),
    }),
  );

  applyPreset(preset: NeoBrutalPreset): void {
    this.surfaceHex.set(preset.surfaceHex);
    this.inkHex.set(preset.inkHex);
    this.borderPx.set(preset.borderPx);
    this.shadowX.set(preset.shadowX);
    this.shadowY.set(preset.shadowY);
    this.radiusPx.set(preset.radiusPx);
  }
}
