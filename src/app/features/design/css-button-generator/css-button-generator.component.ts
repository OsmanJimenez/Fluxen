import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { CSS_BUTTON_GENERATOR_DEFINITION } from './css-button-generator.definition';
import {
  ButtonHoverEffect,
  ButtonVariant,
  buildCssButton,
} from './css-button-generator.logic';

@Component({
  selector: 'fx-feat-css-button-generator',
  standalone: true,
  imports: [FormsModule, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './css-button-generator.component.html',
  styleUrl: './css-button-generator.component.scss',
})
export class CssButtonGeneratorComponent {
  readonly definition = CSS_BUTTON_GENERATOR_DEFINITION;

  readonly label = signal('Comenzar ahora');
  readonly variant = signal<ButtonVariant>('solid');
  readonly accentHex = signal('#2563eb');
  readonly textHex = signal('#ffffff');
  readonly paddingY = signal(12);
  readonly paddingX = signal(24);
  readonly radiusPx = signal(10);
  readonly fontSizePx = signal(15);
  readonly hoverEffect = signal<ButtonHoverEffect>('lift');

  readonly output = computed(() =>
    buildCssButton({
      label: this.label(),
      variant: this.variant(),
      accentHex: this.accentHex(),
      textHex: this.textHex(),
      paddingY: this.paddingY(),
      paddingX: this.paddingX(),
      radiusPx: this.radiusPx(),
      fontSizePx: this.fontSizePx(),
      hoverEffect: this.hoverEffect(),
    }),
  );
}
