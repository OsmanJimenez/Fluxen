import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { SOCIAL_CHARACTER_COUNTER_DEFINITION } from './social-character-counter.definition';
import { analyzeSocialText } from './social-character-counter.logic';

@Component({
  selector: 'fx-feat-social-character-counter',
  standalone: true,
  imports: [AtralumeBadge, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './social-character-counter.component.html',
  styleUrl: './social-character-counter.component.scss',
})
export class SocialCharacterCounterComponent {
  readonly definition = SOCIAL_CHARACTER_COUNTER_DEFINITION;
  readonly text = signal(
    'Construyendo herramientas digitales 100% locales en el navegador con @Fluxen #WebDev #OpenSource',
  );

  readonly report = computed(() => analyzeSocialText(this.text()));

  onInput(event: Event): void {
    this.text.set((event.target as HTMLTextAreaElement).value);
  }

  clear(): void {
    this.text.set('');
  }
}
