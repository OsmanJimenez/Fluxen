import { ChangeDetectionStrategy, Component, OnChanges, computed, inject, input, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { ToolDefinition } from '../../core/models/tool.model';
import { runDataStudioOperation } from '../../engines/data/data-studio.engine';
import { runDesignSocialOperation } from '../../engines/design/design-social.engine';
import { runDevTextOperation } from '../../engines/dev/dev-text.engine';
import { runBarcodeOperation } from '../../engines/utilities/barcode.engine';
import { runCryptoTextOperation } from '../../engines/utilities/web-crypto.engine';

@Component({
  selector: 'fx-generator-workspace',
  standalone: true,
  imports: [FormsModule, AtralumeButton, AtralumeBadge, AtralumeCopyButton],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="fx-gen-grid">
      <section class="fx-card fx-stack">
        <h2>Configuración</h2>

        @if (isDesignOrBarcode()) {
          <div class="fx-field">
            <label for="gen-text">Texto / Título / Contenido</label>
            <input id="gen-text" class="fx-input" [ngModel]="textInput()" (ngModelChange)="textInput.set($event); generate()" />
          </div>
          @if (tool().engineId === 'design-social') {
            <div class="fx-field">
              <label for="gen-sub">Subtítulo opcional</label>
              <input id="gen-sub" class="fx-input" [ngModel]="subtitle()" (ngModelChange)="subtitle.set($event); generate()" />
            </div>
          }
          <div class="fx-row">
            <div class="fx-field fx-grow">
              <label for="gen-c1">Color 1 / Frente</label>
              <input id="gen-c1" type="color" class="fx-color" [ngModel]="color1()" (ngModelChange)="color1.set($event); generate()" />
            </div>
            <div class="fx-field fx-grow">
              <label for="gen-c2">Color 2 / Fondo</label>
              <input id="gen-c2" type="color" class="fx-color" [ngModel]="color2()" (ngModelChange)="color2.set($event); generate()" />
            </div>
          </div>
          @if (tool().engineId === 'design-social') {
            <div class="fx-field">
              <label for="gen-angle">Ángulo ({{ angle() }}°)</label>
              <input id="gen-angle" type="range" min="0" max="360" [ngModel]="angle()" (ngModelChange)="angle.set(+$event); generate()" />
            </div>
            <div class="fx-field">
              <label for="gen-radius">Radio ({{ radius() }}px)</label>
              <input id="gen-radius" type="range" min="0" max="64" [ngModel]="radius()" (ngModelChange)="radius.set(+$event); generate()" />
            </div>
          }
        } @else {
          <div class="fx-field">
            <label for="gen-len">Longitud / Filas / Cantidad</label>
            <input id="gen-len" type="number" min="1" max="128" class="fx-input" [ngModel]="lengthParam()" (ngModelChange)="lengthParam.set(+$event); generate()" />
          </div>
          <div class="fx-field">
            <label for="gen-extra">Entrada o secreto opcional</label>
            <input id="gen-extra" class="fx-input" [ngModel]="textInput()" (ngModelChange)="textInput.set($event)" placeholder="Opcional..." />
          </div>
        }

        <button type="button" atrButton appearance="filled" (click)="generate()">
          Generar nuevo resultado
        </button>
      </section>

      <section class="fx-card fx-stack">
        <div class="fx-row" style="justify-content: space-between;">
          <h2>Previsualización y salida</h2>
          <div class="fx-row">
            @if (codeOutput()) {
              <button type="button" atrCopyButton [text]="codeOutput()">Copiar</button>
              <button type="button" atrButton appearance="outlined" size="small" (click)="download()">
                Descargar
              </button>
            }
          </div>
        </div>

        @if (errorMessage()) {
          <div class="fx-alert fx-alert--danger" role="alert">{{ errorMessage() }}</div>
        }

        @if (svgPreview()) {
          <div class="fx-svg-stage" [innerHTML]="svgPreview()"></div>
        } @else if (previewStyle()) {
          <div class="fx-css-stage" [style]="previewStyle()">
            <span>{{ textInput() || 'Vista previa en vivo' }}</span>
          </div>
        }

        @if (swatches().length > 0) {
          <div class="fx-swatches">
            @for (sw of swatches(); track sw.label + sw.hex) {
              <div class="fx-swatch">
                <span class="fx-swatch__box" [style.background]="sw.hex"></span>
                <strong>{{ sw.label }}</strong>
                <span class="fx-mono fx-muted">{{ sw.hex }}</span>
              </div>
            }
          </div>
        }

        @if (statEntries().length > 0) {
          <div class="fx-row">
            @for (s of statEntries(); track s[0]) {
              <atr-badge tone="info" appearance="soft" size="small">{{ s[0] }}: {{ s[1] }}</atr-badge>
            }
          </div>
        }

        @if (warnings().length > 0) {
          @for (w of warnings(); track w) {
            <div class="fx-alert fx-alert--warning">{{ w }}</div>
          }
        }

        <textarea class="fx-code-out" readonly [value]="codeOutput()" aria-label="Código o resultado generado"></textarea>
      </section>
    </div>
  `,
  styles: `
    .fx-gen-grid {
      display: grid;
      grid-template-columns: minmax(260px, 340px) minmax(0, 1fr);
      gap: 1.15rem;
      align-items: start;
    }
    .fx-field { display: flex; flex-direction: column; gap: 0.3rem; label { font-size: 0.83rem; font-weight: 600; color: var(--fx-text-muted); } }
    .fx-grow { flex: 1 1 110px; }
    .fx-input {
      padding: 0.5rem 0.7rem;
      border-radius: var(--fx-radius-sm);
      border: 1px solid var(--fx-border);
      background: var(--fx-bg-subtle);
      color: var(--fx-text);
      font-size: 0.88rem;
    }
    .fx-color { width: 100%; height: 40px; border: 1px solid var(--fx-border); border-radius: var(--fx-radius-sm); background: transparent; cursor: pointer; }
    .fx-svg-stage {
      display: grid;
      place-items: center;
      padding: 1rem;
      border-radius: var(--fx-radius-md);
      background: var(--fx-bg-subtle);
      border: 1px solid var(--fx-border);
      overflow: auto;
    }
    .fx-css-stage {
      min-height: 150px;
      border-radius: var(--fx-radius-md);
      display: grid;
      place-items: center;
      font-weight: 700;
      font-size: 1.1rem;
      padding: 1.5rem;
      border: 1px solid var(--fx-border);
    }
    .fx-swatches { display: grid; grid-template-columns: repeat(auto-fill, minmax(120px, 1fr)); gap: 0.65rem; }
    .fx-swatch {
      display: flex;
      flex-direction: column;
      gap: 0.25rem;
      font-size: 0.8rem;
      padding: 0.5rem;
      border-radius: var(--fx-radius-sm);
      border: 1px solid var(--fx-border);
    }
    .fx-swatch__box { height: 42px; border-radius: 6px; border: 1px solid var(--fx-border); }
    .fx-code-out {
      width: 100%;
      min-height: 180px;
      padding: 0.75rem;
      border-radius: var(--fx-radius-sm);
      border: 1px solid var(--fx-border);
      background: var(--fx-bg-subtle);
      color: var(--fx-text);
      font-family: var(--fx-font-mono);
      font-size: 0.84rem;
      resize: vertical;
    }
    .fx-muted { color: var(--fx-text-muted); font-size: 0.76rem; }
    @media (max-width: 840px) { .fx-gen-grid { grid-template-columns: 1fr; } }
  `,
})
export class GeneratorWorkspaceComponent implements OnChanges {
  private readonly sanitizer = inject(DomSanitizer);

  readonly tool = input.required<ToolDefinition>();

  readonly textInput = signal('https://osmanjimenez.github.io/Fluxen/');
  readonly subtitle = signal('Suite universal 100 % local');
  readonly color1 = signal('#2563eb');
  readonly color2 = signal('#0ea5e9');
  readonly angle = signal(135);
  readonly radius = signal(18);
  readonly lengthParam = signal(20);

  readonly codeOutput = signal('');
  readonly svgPreview = signal<SafeHtml | null>(null);
  readonly previewStyle = signal<Readonly<Record<string, string>> | null>(null);
  readonly swatches = signal<readonly { label: string; hex: string }[]>([]);
  readonly stats = signal<Readonly<Record<string, string | number>>>({});
  readonly warnings = signal<readonly string[]>([]);
  readonly errorMessage = signal<string | null>(null);

  readonly isDesignOrBarcode = computed(() =>
    this.tool().engineId === 'design-social' || this.tool().engineId === 'barcode'
  );
  readonly statEntries = computed(() => Object.entries(this.stats()));

  ngOnChanges(): void {
    const t = this.tool();
    this.textInput.set(t.engineId === 'barcode' ? 'https://osmanjimenez.github.io/Fluxen/' : 'Fluxen Universal Toolkit');
    this.color2.set(t.operationId === 'contrast-checker' ? '#ffffff' : '#0ea5e9');
    void this.generate();
  }

  async generate(): Promise<void> {
    const t = this.tool();
    this.errorMessage.set(null);
    this.warnings.set([]);
    this.svgPreview.set(null);
    this.previewStyle.set(null);
    this.swatches.set([]);

    try {
      if (t.engineId === 'barcode') {
        const res = runBarcodeOperation(t.operationId, {
          input: this.textInput(),
          fgColor: this.color1(),
          bgColor: '#ffffff',
        });
        this.codeOutput.set(res.svg);
        this.svgPreview.set(this.sanitizer.bypassSecurityTrustHtml(res.svg));
        this.stats.set({ Formato: res.format });
      } else if (t.engineId === 'design-social') {
        const res = runDesignSocialOperation(t.operationId, {
          input: this.textInput(),
          subtitle: this.subtitle(),
          color1: this.color1(),
          color2: this.color2(),
          angle: this.angle(),
          radius: this.radius(),
        });
        this.codeOutput.set(res.code);
        this.previewStyle.set(res.previewStyle ?? null);
        this.swatches.set(res.swatches ?? []);
        this.stats.set(res.stats ?? {});
        if (res.svgPreview) {
          this.svgPreview.set(this.sanitizer.bypassSecurityTrustHtml(res.svgPreview));
        }
      } else if (t.engineId === 'web-crypto') {
        const res = await runCryptoTextOperation(t.operationId, this.textInput(), {
          length: this.lengthParam(),
          bytes: this.lengthParam(),
          words: Math.max(3, Math.min(12, this.lengthParam())),
          count: 5,
        });
        this.codeOutput.set(res.text);
        this.stats.set(res.stats ?? {});
        this.warnings.set(res.warnings ?? []);
      } else if (t.engineId === 'data-studio') {
        const res = runDataStudioOperation(t.operationId, '', { rows: this.lengthParam() });
        this.codeOutput.set(res.text);
        this.stats.set(res.stats);
      } else {
        const res = runDevTextOperation(t.operationId, this.textInput(), {
          count: Math.min(50, this.lengthParam()),
          length: this.lengthParam(),
          paragraphs: Math.max(1, Math.min(10, this.lengthParam())),
        });
        this.codeOutput.set(res.text);
        this.stats.set(res.stats ?? {});
      }
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'Error al generar resultado.');
    }
  }

  download(): void {
    const content = this.codeOutput();
    if (!content) return;
    const isSvg = content.trim().startsWith('<svg');
    const blob = new Blob([content], { type: isSvg ? 'image/svg+xml' : 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${this.tool().id}.${isSvg ? 'svg' : 'txt'}`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
}
