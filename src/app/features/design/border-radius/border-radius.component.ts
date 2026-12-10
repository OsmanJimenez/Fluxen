import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { BORDER_RADIUS_DEFINITION } from './border-radius.definition';
import {
  BorderRadiusUnit,
  buildBorderRadiusCss,
  buildEllipticalBorderRadius,
  buildSimpleBorderRadius,
} from './border-radius.logic';

@Component({
  selector: 'fx-feat-border-radius',
  standalone: true,
  imports: [FormsModule, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './border-radius.component.html',
  styleUrl: './border-radius.component.scss',
})
export class BorderRadiusComponent {
  readonly definition = BORDER_RADIUS_DEFINITION;

  readonly mode = signal<'simple' | 'elliptical'>('simple');
  readonly unit = signal<BorderRadiusUnit>('px');
  readonly linked = signal(false);

  readonly tl = signal(24);
  readonly tr = signal(24);
  readonly br = signal(24);
  readonly bl = signal(24);

  readonly h1 = signal(30);
  readonly h2 = signal(70);
  readonly h3 = signal(70);
  readonly h4 = signal(30);
  readonly v1 = signal(30);
  readonly v2 = signal(30);
  readonly v3 = signal(70);
  readonly v4 = signal(70);

  readonly radiusValue = computed(() =>
    this.mode() === 'simple'
      ? buildSimpleBorderRadius({
          tl: this.tl(),
          tr: this.tr(),
          br: this.br(),
          bl: this.bl(),
          unit: this.unit(),
        })
      : buildEllipticalBorderRadius({
          h1: this.h1(),
          h2: this.h2(),
          h3: this.h3(),
          h4: this.h4(),
          v1: this.v1(),
          v2: this.v2(),
          v3: this.v3(),
          v4: this.v4(),
        }),
  );

  readonly cssRule = computed(() => buildBorderRadiusCss(this.radiusValue()));

  setCorner(corner: 'tl' | 'tr' | 'br' | 'bl', val: number): void {
    if (this.linked()) {
      this.tl.set(val);
      this.tr.set(val);
      this.br.set(val);
      this.bl.set(val);
      return;
    }
    this[corner].set(val);
  }

  applyPreset(kind: 'card' | 'pill' | 'drop' | 'organic'): void {
    if (kind === 'organic') {
      this.mode.set('elliptical');
      this.h1.set(62);
      this.h2.set(38);
      this.h3.set(46);
      this.h4.set(54);
      this.v1.set(34);
      this.v2.set(58);
      this.v3.set(42);
      this.v4.set(66);
      return;
    }
    this.mode.set('simple');
    if (kind === 'card') {
      this.unit.set('px');
      this.tl.set(16);
      this.tr.set(16);
      this.br.set(16);
      this.bl.set(16);
    } else if (kind === 'pill') {
      this.unit.set('px');
      this.tl.set(999);
      this.tr.set(999);
      this.br.set(999);
      this.bl.set(999);
    } else {
      this.unit.set('%');
      this.tl.set(50);
      this.tr.set(50);
      this.br.set(50);
      this.bl.set(0);
    }
  }
}
