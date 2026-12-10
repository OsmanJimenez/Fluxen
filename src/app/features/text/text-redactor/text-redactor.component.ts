import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { TEXT_REDACTOR_DEFINITION } from './text-redactor.definition';
import { redactSensitiveText } from './text-redactor.logic';

@Component({
  selector: 'fx-feat-text-redactor',
  standalone: true,
  imports: [AtralumeBadge, AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './text-redactor.component.html',
  styleUrl: './text-redactor.component.scss',
})
export class TextRedactorComponent {
  readonly definition = TEXT_REDACTOR_DEFINITION;
  readonly input = signal("Cliente: ana@empresa.com, tel +34 612-345-678, tarjeta 4532-1234-5678-9012, IP 192.168.1.45.");
  readonly output = computed(() => redactSensitiveText(this.input()));
  onInput(e: Event): void { this.input.set((e.target as HTMLTextAreaElement).value); }
}
