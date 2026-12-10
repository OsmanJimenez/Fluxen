import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { ROMAN_NUMERALS_DEFINITION } from './roman-numerals.definition';
import { toRoman, fromRoman } from './roman-numerals.logic';

@Component({
  selector: 'fx-roman-numerals',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent],
  templateUrl: './roman-numerals.component.html',
  styleUrl: './roman-numerals.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RomanNumeralsComponent {
  readonly def = ROMAN_NUMERALS_DEFINITION;
  readonly arabic = signal(2026);
  readonly romanInput = signal('MMXXVI');
  readonly romanOut = computed(() => toRoman(this.arabic()));
  readonly arabicOut = computed(() => fromRoman(this.romanInput()));
}
