import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { FANCY_TEXT_GENERATOR_DEFINITION } from './fancy-text-generator.definition';
import { generateFancyTextVariants } from './fancy-text-generator.logic';

@Component({
  selector: 'fx-feat-fancy-text-generator',
  standalone: true,
  imports: [AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './fancy-text-generator.component.html',
  styleUrl: './fancy-text-generator.component.scss',
})
export class FancyTextGeneratorComponent {
  readonly definition = FANCY_TEXT_GENERATOR_DEFINITION;
  readonly input = signal('Fluxen Digital Toolkit');
  readonly variants = computed(() => generateFancyTextVariants(this.input()));
  onInput(e: Event): void { this.input.set((e.target as HTMLInputElement).value); }
}
