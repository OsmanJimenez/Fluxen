import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { UUID_GENERATOR_DEFINITION } from './uuid-generator.definition';
import { generateUuidBatch } from './uuid-generator.logic';
@Component({
  selector: 'fx-uuid-generator',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, AtralumeButton, AtralumeCopyButton],
  templateUrl: './uuid-generator.component.html',
  styleUrl: './uuid-generator.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UuidGeneratorComponent {
  readonly def = UUID_GENERATOR_DEFINITION;
  readonly count = signal(5);
  readonly uuids = signal(generateUuidBatch(5));
  readonly joined = computed(() => this.uuids().join('\n'));
  regenerate() { this.uuids.set(generateUuidBatch(this.count())); }
}
