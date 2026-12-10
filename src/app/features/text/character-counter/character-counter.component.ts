import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { CHARACTER_COUNTER_DEFINITION } from './character-counter.definition';
import { countCharactersDetailed } from './character-counter.logic';

@Component({
  selector: 'fx-feat-character-counter',
  standalone: true,
  imports: [FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './character-counter.component.html',
  styleUrl: './character-counter.component.scss',
})
export class CharacterCounterComponent {
  readonly definition = CHARACTER_COUNTER_DEFINITION;
  readonly text = signal('Hola Fluxen 🚀 — conteo exacto de caracteres y bytes UTF-8.');
  readonly stats = computed(() => countCharactersDetailed(this.text()));
  onInput(e: Event): void { this.text.set((e.target as HTMLTextAreaElement).value); }
}
