import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { SECRET_GENERATOR_DEFINITION } from './secret-generator.definition';
import { generateSecretKey } from './secret-generator.logic';
@Component({
  selector: 'fx-secret-generator',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, AtralumeButton, AtralumeCopyButton],
  templateUrl: './secret-generator.component.html',
  styleUrl: './secret-generator.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SecretGeneratorComponent {
  readonly def = SECRET_GENERATOR_DEFINITION;
  readonly bytes = signal(32);
  readonly secret = signal(generateSecretKey(32));
  regenerate() { this.secret.set(generateSecretKey(this.bytes())); }
}
