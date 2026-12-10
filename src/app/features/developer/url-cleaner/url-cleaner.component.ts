import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { URL_CLEANER_DEFINITION } from './url-cleaner.definition';
import { cleanTrackingUrl } from './url-cleaner.logic';
@Component({
  selector: 'fx-url-cleaner',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, AtralumeButton, AtralumeCopyButton],
  templateUrl: './url-cleaner.component.html',
  styleUrl: './url-cleaner.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UrlCleanerComponent {
  readonly def = URL_CLEANER_DEFINITION;
  readonly input = signal("https://example.com/post?id=42&utm_source=x&fbclid=123&gclid=abc");
  readonly state = computed(() => {
    try { return { out: cleanTrackingUrl(this.input()), error: null as string | null }; }
    catch (e) { return { out: '', error: e instanceof Error ? e.message : 'Error de transformación' }; }
  });
  clear() { this.input.set(''); }
}
