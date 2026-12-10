import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { GLASSMORPHISM_GENERATOR_DEFINITION } from './glassmorphism-generator.definition';
import { GLASS_BACKDROPS, buildGlassStyles } from './glassmorphism-generator.logic';

@Component({
  selector: 'fx-feat-glassmorphism-generator',
  standalone: true,
  imports: [FormsModule, AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './glassmorphism-generator.component.html',
  styleUrl: './glassmorphism-generator.component.scss',
})
export class GlassmorphismGeneratorComponent {
  readonly definition = GLASSMORPHISM_GENERATOR_DEFINITION;
  readonly backdrops = GLASS_BACKDROPS;

  readonly backdropId = signal('ocean');
  readonly tintHex = signal('#ffffff');
  readonly opacity = signal(0.18);
  readonly blurPx = signal(16);
  readonly saturatePct = signal(160);
  readonly borderOpacity = signal(0.32);
  readonly radiusPx = signal(20);

  readonly activeBackdrop = computed(
    () => this.backdrops.find((b) => b.id === this.backdropId()) ?? this.backdrops[0],
  );

  readonly styles = computed(() =>
    buildGlassStyles({
      tintHex: this.tintHex(),
      opacity: this.opacity(),
      blurPx: this.blurPx(),
      saturatePct: this.saturatePct(),
      borderOpacity: this.borderOpacity(),
      radiusPx: this.radiusPx(),
    }),
  );
}
