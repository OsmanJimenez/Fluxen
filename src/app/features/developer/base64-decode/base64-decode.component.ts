import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { BASE64_DECODE_DEFINITION } from './base64-decode.definition';
import { decodeBase64Strict } from './base64-decode.logic';
@Component({
  selector: 'fx-base64-decode',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, AtralumeButton, AtralumeCopyButton],
  templateUrl: './base64-decode.component.html',
  styleUrl: './base64-decode.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Base64DecodeComponent {
  readonly def = BASE64_DECODE_DEFINITION;
  readonly input = signal("Rmx1eGVuIDIwMjY=");
  readonly state = computed(() => {
    try { return { out: decodeBase64Strict(this.input()), error: null as string | null }; }
    catch (e) { return { out: '', error: e instanceof Error ? e.message : 'Error de transformación' }; }
  });
  clear() { this.input.set(''); }
}
