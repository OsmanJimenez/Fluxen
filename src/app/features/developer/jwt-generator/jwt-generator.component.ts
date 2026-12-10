import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { JWT_GENERATOR_DEFINITION } from './jwt-generator.definition';
import { createSignedJwt } from './jwt-generator.logic';
@Component({
  selector: 'fx-jwt-generator',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, AtralumeButton, AtralumeCopyButton],
  templateUrl: './jwt-generator.component.html',
  styleUrl: './jwt-generator.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class JwtGeneratorComponent {
  readonly def = JWT_GENERATOR_DEFINITION;
  readonly payload = signal('{\n  "sub": "user_42",\n  "role": "admin"\n}');
  readonly secret = signal('mi-secreto-local-256bits');
  readonly token = signal('');
  readonly error = signal<string | null>(null);
  constructor() { void this.sign(); }
  async sign() {
    this.error.set(null);
    try { this.token.set(await createSignedJwt(this.payload(), this.secret())); }
    catch (e) { this.error.set(e instanceof Error ? e.message : 'Error firmando JWT'); }
  }
}
