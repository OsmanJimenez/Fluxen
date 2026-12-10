import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { PX_TO_REM_DEFINITION } from './px-to-rem.definition';
import { convertPxRem } from './px-to-rem.logic';
@Component({
  selector: 'fx-px-to-rem',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, AtralumeCopyButton],
  templateUrl: './px-to-rem.component.html',
  styleUrl: './px-to-rem.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PxToRemComponent {
  readonly def = PX_TO_REM_DEFINITION;
  readonly px = signal(24); readonly root = signal(16);
  readonly res = computed(() => convertPxRem(this.px(), this.root()));
}
