import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { UTM_CLEANER_DEFINITION } from './utm-cleaner.definition';
import { stripUtmParams } from './utm-cleaner.logic';
@Component({
  selector: 'fx-utm-cleaner',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, AtralumeCopyButton],
  templateUrl: './utm-cleaner.component.html',
  styleUrl: './utm-cleaner.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UtmCleanerComponent {
  readonly def = UTM_CLEANER_DEFINITION;
  readonly input = signal('https://example.com/blog?id=7&utm_source=x&utm_medium=social&utm_campaign=q1');
  readonly cleaned = computed(() => stripUtmParams(this.input()));
}
