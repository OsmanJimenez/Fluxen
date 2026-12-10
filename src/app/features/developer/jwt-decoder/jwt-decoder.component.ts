import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { JWT_DECODER_DEFINITION } from './jwt-decoder.definition';
import { inspectJwtToken } from './jwt-decoder.logic';
@Component({
  selector: 'fx-jwt-decoder',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, AtralumeCopyButton],
  templateUrl: './jwt-decoder.component.html',
  styleUrl: './jwt-decoder.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class JwtDecoderComponent {
  readonly def = JWT_DECODER_DEFINITION;
  readonly token = signal('eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkFkYSBMb3ZlbGFjZSIsImlhdCI6MTUxNjIzOTAyMn0.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c');
  readonly res = computed(() => inspectJwtToken(this.token()));
  readonly headerJson = computed(() => this.res().data ? JSON.stringify(this.res().data!.header, null, 2) : '');
  readonly payloadJson = computed(() => this.res().data ? JSON.stringify(this.res().data!.payload, null, 2) : '');
}
