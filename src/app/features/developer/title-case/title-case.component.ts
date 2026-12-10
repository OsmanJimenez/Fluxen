import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { TITLE_CASE_DEFINITION } from './title-case.definition';
import { toTitleCase } from './title-case.logic';
@Component({
  selector: 'fx-title-case',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, AtralumeButton, AtralumeCopyButton],
  templateUrl: './title-case.component.html',
  styleUrl: './title-case.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TitleCaseComponent {
  readonly def = TITLE_CASE_DEFINITION;
  readonly input = signal("the quick brown fox");
  readonly state = computed(() => {
    try { return { out: toTitleCase(this.input()), error: null as string | null }; }
    catch (e) { return { out: '', error: e instanceof Error ? e.message : 'Error de transformación' }; }
  });
  clear() { this.input.set(''); }
}
