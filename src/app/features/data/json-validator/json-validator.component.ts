import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { JSON_VALIDATOR_DEFINITION } from './json-validator.definition';
import { validateJsonWithLocation } from './json-validator.logic';

@Component({
  selector: 'fx-feat-json-validator',
  standalone: true,
  imports: [AtralumeBadge, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './json-validator.component.html',
  styleUrl: './json-validator.component.scss',
})
export class JsonValidatorComponent {
  readonly definition = JSON_VALIDATOR_DEFINITION;
  readonly raw = signal('{\n  "ok": true,\n  "count": 42\n}');
  readonly report = computed(() => validateJsonWithLocation(this.raw()));
  onInput(e: Event): void { this.raw.set((e.target as HTMLTextAreaElement).value); }
}
