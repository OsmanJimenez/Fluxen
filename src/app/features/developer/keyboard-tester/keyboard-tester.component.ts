import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { KEYBOARD_TESTER_DEFINITION } from './keyboard-tester.definition';
import { formatKeyEvent, KeyCapture } from './keyboard-tester.logic';
@Component({
  selector: 'fx-keyboard-tester',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent],
  templateUrl: './keyboard-tester.component.html',
  styleUrl: './keyboard-tester.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class KeyboardTesterComponent {
  readonly def = KEYBOARD_TESTER_DEFINITION;
  readonly last = signal<KeyCapture | null>(null);
  onKeyDown(ev: KeyboardEvent) { ev.preventDefault(); this.last.set(formatKeyEvent(ev)); }
}
