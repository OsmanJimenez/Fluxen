import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { CASE_CONVERTER_DEFINITION } from './case-converter.definition';
import { convertTextCase, TextCaseMode } from './case-converter.logic';

@Component({
  selector: 'fx-feat-case-converter',
  standalone: true,
  imports: [AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './case-converter.component.html',
  styleUrl: './case-converter.component.scss',
})
export class CaseConverterComponent {
  readonly definition = CASE_CONVERTER_DEFINITION;
  readonly modes: readonly { id: TextCaseMode; label: string }[] = [
    { id: 'upper', label: 'UPPER' }, { id: 'lower', label: 'lower' }, { id: 'title', label: 'Title Case' },
    { id: 'sentence', label: 'Sentence case' }, { id: 'camel', label: 'camelCase' }, { id: 'pascal', label: 'PascalCase' },
    { id: 'snake', label: 'snake_case' }, { id: 'kebab', label: 'kebab-case' }, { id: 'constant', label: 'CONSTANT_CASE' },
  ];
  readonly input = signal('fluxenUniversal digital_toolkit');
  readonly mode = signal<TextCaseMode>('camel');
  readonly output = computed(() => convertTextCase(this.input(), this.mode()));
  onInput(e: Event): void { this.input.set((e.target as HTMLTextAreaElement).value); }
}
