import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { XML_VALIDATOR_DEFINITION } from './xml-validator.definition';
import { validateXmlStructure } from './xml-validator.logic';
@Component({
  selector: 'fx-xml-validator',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent],
  templateUrl: './xml-validator.component.html',
  styleUrl: './xml-validator.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class XmlValidatorComponent {
  readonly def = XML_VALIDATOR_DEFINITION;
  readonly input = signal('<note><to>Ada</to><body/></note>');
  readonly res = computed(() => validateXmlStructure(this.input()));
}
