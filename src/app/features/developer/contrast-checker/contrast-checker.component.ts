import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { CONTRAST_CHECKER_DEFINITION } from './contrast-checker.definition';
import { computeWcagContrast } from './contrast-checker.logic';
@Component({
  selector: 'fx-contrast-checker',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent],
  templateUrl: './contrast-checker.component.html',
  styleUrl: './contrast-checker.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContrastCheckerComponent {
  readonly def = CONTRAST_CHECKER_DEFINITION;
  readonly fg = signal('#0F172A'); readonly bg = signal('#FFFFFF');
  readonly res = computed(() => computeWcagContrast(this.fg(), this.bg()));
}
