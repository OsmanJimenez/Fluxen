import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { NEUMORPHISM_GENERATOR_DEFINITION } from './neumorphism-generator.definition';
import {
  LightDirection,
  NeumorphismShape,
  buildNeumorphismStyles,
} from './neumorphism-generator.logic';

@Component({
  selector: 'fx-feat-neumorphism-generator',
  standalone: true,
  imports: [FormsModule, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './neumorphism-generator.component.html',
  styleUrl: './neumorphism-generator.component.scss',
})
export class NeumorphismGeneratorComponent {
  readonly definition = NEUMORPHISM_GENERATOR_DEFINITION;

  readonly baseHex = signal('#e0e5ec');
  readonly shape = signal<NeumorphismShape>('flat');
  readonly lightDirection = signal<LightDirection>('top-left');
  readonly distancePx = signal(14);
  readonly blurPx = signal(28);
  readonly intensity = signal(0.15);
  readonly radiusPx = signal(28);

  readonly styles = computed(() =>
    buildNeumorphismStyles({
      baseHex: this.baseHex(),
      shape: this.shape(),
      lightDirection: this.lightDirection(),
      distancePx: this.distancePx(),
      blurPx: this.blurPx(),
      intensity: this.intensity(),
      radiusPx: this.radiusPx(),
    }),
  );
}
