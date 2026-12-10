import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { UNIT_CONVERTER_DEFINITION } from './unit-converter.definition';
import { CATEGORIES, convertCategory } from './unit-converter.logic';

@Component({
  selector: 'fx-unit-converter',
  standalone: true,
  imports: [FormsModule, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  templateUrl: './unit-converter.component.html',
  styleUrl: './unit-converter.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UnitConverterComponent {
  readonly def = UNIT_CONVERTER_DEFINITION;
  readonly categories = CATEGORIES;
  readonly category = signal<keyof typeof CATEGORIES>('length');
  readonly value = signal(1);
  readonly fromId = signal('km');
  readonly toId = signal('m');
  readonly currentUnits = computed(() => CATEGORIES[this.category()]);
  readonly result = computed(() => convertCategory(this.category(), this.value(), this.fromId(), this.toId()));
  onCategoryChange(cat: keyof typeof CATEGORIES) {
    this.category.set(cat);
    const list = CATEGORIES[cat];
    this.fromId.set(list[0].id);
    this.toId.set(list[1]?.id ?? list[0].id);
  }
}
