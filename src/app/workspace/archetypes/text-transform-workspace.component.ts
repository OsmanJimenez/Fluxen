import { ChangeDetectionStrategy, Component, OnChanges, computed, inject, input, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { ToolDefinition } from '../../core/models/tool.model';
import { runDataStudioOperation } from '../../engines/data/data-studio.engine';
import { runDevTextOperation } from '../../engines/dev/dev-text.engine';
import { runHttpRequest } from '../../engines/dev/http-client.engine';
import { runCryptoTextOperation } from '../../engines/utilities/web-crypto.engine';
import { EngineRegistryService } from '../../core/registries/engine-registry.service';

@Component({
  selector: 'fx-text-transform-workspace',
  standalone: true,
  imports: [FormsModule, AtralumeButton, AtralumeBadge, AtralumeCopyButton],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="fx-tt-shell fx-stack">
      @if (tool().requiresExternalNetwork) {
        <div class="fx-alert fx-alert--warning" role="note">
          <strong>Conexión externa explícita:</strong> Esta herramienta envía solicitudes HTTP únicamente cuando haces clic en «Enviar», directamente desde tu navegador y respetando CORS.
        </div>
      }

      @if (isHttpClient()) {
        <section class="fx-card fx-stack">
          <div class="fx-row">
            <select class="fx-select" [ngModel]="httpMethod()" (ngModelChange)="httpMethod.set($event)" aria-label="Método HTTP">
              <option value="GET">GET</option>
              <option value="POST">POST</option>
              <option value="PUT">PUT</option>
              <option value="PATCH">PATCH</option>
              <option value="DELETE">DELETE</option>
            </select>
            <input
              class="fx-input fx-grow"
              type="url"
              [ngModel]="httpUrl()"
              (ngModelChange)="httpUrl.set($event)"
              placeholder="https://api.github.com/zen"
              aria-label="URL de solicitud"
            />
            <button type="button" atrButton appearance="filled" [disabled]="running()" (click)="execute()">
              {{ running() ? 'Enviando...' : 'Enviar solicitud' }}
            </button>
          </div>
          <textarea
            class="fx-code-area fx-code-area--sm"
            [ngModel]="httpHeaders()"
            (ngModelChange)="httpHeaders.set($event)"
            placeholder="Encabezados opcionales (uno por línea: Accept: application/json)"
          ></textarea>
          @if (httpMethod() !== 'GET') {
            <textarea
              class="fx-code-area fx-code-area--sm"
              [ngModel]="inputText()"
              (ngModelChange)="inputText.set($event)"
              placeholder="Cuerpo de la solicitud (JSON / texto)"
            ></textarea>
          }
        </section>
      } @else {
        <section class="fx-card fx-stack">
          <div class="fx-tt-toolbar">
            <div class="fx-row">
              @if (needsRegexParams()) {
                <input class="fx-input" [ngModel]="paramPattern()" (ngModelChange)="paramPattern.set($event); onLiveChange()" placeholder="Patrón regex (ej. \\w+)" aria-label="Patrón regex" />
                <input class="fx-input fx-input--xs" [ngModel]="paramFlags()" (ngModelChange)="paramFlags.set($event); onLiveChange()" placeholder="gi" aria-label="Flags" />
              }
              @if (needsPasswordParam()) {
                <input class="fx-input" type="password" [ngModel]="paramPassword()" (ngModelChange)="paramPassword.set($event)" placeholder="Contraseña secreta AES-256-GCM" aria-label="Contraseña" />
              }
              @if (needsJsonPathParam()) {
                <input class="fx-input" [ngModel]="paramExpr()" (ngModelChange)="paramExpr.set($event); onLiveChange()" placeholder="$.herramientas" aria-label="Expresión JSONPath" />
              }
              @if (needsFindReplace()) {
                <input class="fx-input" [ngModel]="paramFind()" (ngModelChange)="paramFind.set($event); onLiveChange()" placeholder="Buscar..." aria-label="Buscar" />
                <input class="fx-input" [ngModel]="paramReplace()" (ngModelChange)="paramReplace.set($event); onLiveChange()" placeholder="Reemplazar por..." aria-label="Reemplazar" />
              }
            </div>
            <div class="fx-row">
              <button type="button" atrButton appearance="outlined" size="small" (click)="loadSample()">Ejemplo</button>
              <button type="button" atrButton appearance="text" size="small" (click)="clearAll()">Limpiar</button>
              <button type="button" atrButton appearance="filled" size="small" [disabled]="running()" (click)="execute()">
                {{ isPlayground() ? 'Ejecutar en sandbox' : 'Procesar' }}
              </button>
            </div>
          </div>

          <div class="fx-tt-grid" [class.fx-tt-grid--triple]="isDiffTool()">
            <div class="fx-pane">
              <div class="fx-pane__head">
                <span>{{ isDiffTool() ? 'Original (A)' : 'Entrada' }}</span>
                <span class="fx-mono fx-muted">{{ inputText().length }} chars</span>
              </div>
              <textarea
                class="fx-code-area"
                [ngModel]="inputText()"
                (ngModelChange)="inputText.set($event); onLiveChange()"
                [placeholder]="tool().inputPlaceholder || 'Escribe o pega tu contenido aquí...'"
                aria-label="Entrada de texto"
              ></textarea>
            </div>

            @if (isDiffTool()) {
              <div class="fx-pane">
                <div class="fx-pane__head">
                  <span>Modificado (B)</span>
                  <span class="fx-mono fx-muted">{{ secondaryText().length }} chars</span>
                </div>
                <textarea
                  class="fx-code-area"
                  [ngModel]="secondaryText()"
                  (ngModelChange)="secondaryText.set($event); onLiveChange()"
                  placeholder="Pega la segunda versión para comparar..."
                  aria-label="Texto secundario"
                ></textarea>
              </div>
            }

            <div class="fx-pane">
              <div class="fx-pane__head">
                <span>Resultado</span>
                <div class="fx-row">
                  @if (outputText()) {
                    <button type="button" atrCopyButton [text]="outputText()">Copiar</button>
                    <button type="button" atrButton appearance="outlined" size="small" (click)="downloadOutput()">
                      Descargar
                    </button>
                  }
                </div>
              </div>
              @if (errorMessage()) {
                <div class="fx-alert fx-alert--danger" role="alert">{{ errorMessage() }}</div>
              } @else if (isPlayground()) {
                <iframe
                  class="fx-sandbox-frame"
                  sandbox="allow-scripts"
                  [attr.srcdoc]="sandboxDoc()"
                  title="Vista previa aislada en sandbox"
                ></iframe>
              } @else {
                <textarea
                  class="fx-code-area fx-code-area--out"
                  readonly
                  [value]="outputText()"
                  placeholder="El resultado aparecerá aquí..."
                  aria-label="Resultado"
                ></textarea>
              }
            </div>
          </div>
        </section>
      }

      @if (warnings().length > 0) {
        @for (w of warnings(); track w) {
          <div class="fx-alert fx-alert--warning">{{ w }}</div>
        }
      }

      @if (statEntries().length > 0) {
        <div class="fx-row">
          @for (s of statEntries(); track s[0]) {
            <atr-badge tone="info" appearance="soft" size="small">{{ s[0] }}: {{ s[1] }}</atr-badge>
          }
        </div>
      }

      @if (renderedHtml()) {
        <section class="fx-card fx-stack">
          <h3>Vista previa renderizada</h3>
          <div class="fx-md-preview" [innerHTML]="renderedHtml()"></div>
        </section>
      }

      @if (isHttpClient() && outputText()) {
        <section class="fx-card fx-stack">
          <div class="fx-pane__head">
            <h3>Respuesta HTTP</h3>
            <button type="button" atrCopyButton [text]="outputText()">Copiar cuerpo</button>
          </div>
          <textarea class="fx-code-area fx-code-area--out" readonly [value]="outputText()"></textarea>
        </section>
      }
    </div>
  `,
  styles: `
    .fx-tt-toolbar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 0.75rem;
    }
    .fx-tt-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 1rem;
    }
    .fx-tt-grid--triple {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
    .fx-pane {
      display: flex;
      flex-direction: column;
      gap: 0.45rem;
    }
    .fx-pane__head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 0.84rem;
      font-weight: 600;
    }
    .fx-code-area {
      width: 100%;
      min-height: 290px;
      padding: 0.8rem;
      border-radius: var(--fx-radius-sm);
      border: 1px solid var(--fx-border);
      background: var(--fx-bg-subtle);
      color: var(--fx-text);
      font-family: var(--fx-font-mono);
      font-size: 0.85rem;
      line-height: 1.5;
      resize: vertical;
    }
    .fx-code-area--sm { min-height: 84px; }
    .fx-code-area--out { background: var(--fx-bg-elevated); }
    .fx-input, .fx-select {
      padding: 0.45rem 0.65rem;
      border-radius: var(--fx-radius-sm);
      border: 1px solid var(--fx-border);
      background: var(--fx-bg-elevated);
      color: var(--fx-text);
      font-size: 0.85rem;
    }
    .fx-input--xs { width: 64px; }
    .fx-grow { flex: 1 1 280px; }
    .fx-sandbox-frame {
      width: 100%;
      min-height: 290px;
      border: 1px solid var(--fx-border);
      border-radius: var(--fx-radius-sm);
      background: #ffffff;
    }
    .fx-md-preview {
      padding: 0.85rem 1rem;
      border-radius: var(--fx-radius-sm);
      border: 1px solid var(--fx-border);
      background: var(--fx-bg-subtle);
      line-height: 1.6;
    }
    .fx-muted { color: var(--fx-text-muted); font-size: 0.78rem; }
    @media (max-width: 900px) {
      .fx-tt-grid, .fx-tt-grid--triple { grid-template-columns: 1fr; }
    }
  `,
})
export class TextTransformWorkspaceComponent implements OnChanges {
  private readonly sanitizer = inject(DomSanitizer);
  private readonly engines = inject(EngineRegistryService);

  readonly tool = input.required<ToolDefinition>();

  readonly inputText = signal('');
  readonly secondaryText = signal('');
  readonly outputText = signal('');
  readonly renderedHtml = signal<SafeHtml | null>(null);
  readonly sandboxDoc = signal('');
  readonly stats = signal<Readonly<Record<string, string | number>>>({});
  readonly warnings = signal<readonly string[]>([]);
  readonly errorMessage = signal<string | null>(null);
  readonly running = signal(false);

  readonly paramPattern = signal('\\b\\w+@\\w+\\.\\w+\\b');
  readonly paramFlags = signal('gi');
  readonly paramPassword = signal('');
  readonly paramExpr = signal('$.herramientas');
  readonly paramFind = signal('');
  readonly paramReplace = signal('');

  readonly httpMethod = signal('GET');
  readonly httpUrl = signal('https://api.github.com/zen');
  readonly httpHeaders = signal('Accept: application/json');

  readonly isDiffTool = computed(() =>
    ['diff-checker', 'text-diff', 'json-diff', 'markdown-diff'].includes(this.tool().operationId)
  );
  readonly isHttpClient = computed(() => this.tool().archetype === 'http-client');
  readonly isPlayground = computed(() => this.tool().archetype === 'playground');
  readonly needsRegexParams = computed(() =>
    ['regex-tester', 'regex-match-extractor', 'regex-splitter'].includes(this.tool().operationId)
  );
  readonly needsPasswordParam = computed(() =>
    ['encrypt-text', 'decrypt-text'].includes(this.tool().operationId)
  );
  readonly needsJsonPathParam = computed(() => this.tool().operationId === 'json-path');
  readonly needsFindReplace = computed(() => this.tool().operationId === 'find-replace');
  readonly statEntries = computed(() => Object.entries(this.stats()));

  ngOnChanges(): void {
    const t = this.tool();
    this.errorMessage.set(null);
    this.warnings.set([]);
    this.renderedHtml.set(null);
    this.inputText.set(t.sampleInput ?? '');
    if (this.isDiffTool()) {
      this.secondaryText.set((t.sampleInput ?? 'Texto base') + '\nLínea añadida para comparar.');
    }
    if (!this.isHttpClient() && !this.needsPasswordParam()) {
      void this.execute();
    }
  }

  onLiveChange(): void {
    if (!this.isHttpClient() && !this.isPlayground() && !this.needsPasswordParam()) {
      void this.execute();
    }
  }

  loadSample(): void {
    this.inputText.set(this.tool().sampleInput ?? 'Fluxen Universal Toolkit');
    void this.execute();
  }

  clearAll(): void {
    this.inputText.set('');
    this.secondaryText.set('');
    this.outputText.set('');
    this.renderedHtml.set(null);
    this.errorMessage.set(null);
    this.stats.set({});
  }

  async execute(): Promise<void> {
    const t = this.tool();
    this.errorMessage.set(null);
    this.warnings.set([]);
    this.running.set(true);

    try {
      if (this.isPlayground()) {
        const code = this.inputText() || '<h1>Fluxen Sandbox</h1><p>Ejecución aislada en iframe.</p>';
        const doc = code.includes('<html') || code.includes('<body')
          ? code
          : `<!doctype html><html><body style="font-family:system-ui;padding:16px">${code}</body></html>`;
        this.sandboxDoc.set(doc);
        this.outputText.set(doc);
        return;
      }

      if (this.isHttpClient()) {
        const res = await runHttpRequest({
          method: this.httpMethod(),
          url: this.httpUrl(),
          headers: this.httpHeaders(),
          body: this.inputText(),
        });
        this.outputText.set(res.body);
        this.stats.set({ Estado: `${res.status} ${res.statusText}`, Tiempo: `${res.durationMs} ms` });
        return;
      }

      const params: Record<string, unknown> = {
        input: this.inputText(),
        secondaryInput: this.secondaryText(),
        pattern: this.paramPattern(),
        flags: this.paramFlags(),
        password: this.paramPassword(),
        expression: this.paramExpr(),
        find: this.paramFind(),
        replace: this.paramReplace(),
      };

      if (t.engineId === 'web-crypto') {
        const res = await runCryptoTextOperation(t.operationId, this.inputText(), params);
        this.outputText.set(res.text);
        this.stats.set(res.stats ?? {});
        this.warnings.set(res.warnings ?? []);
      } else if (t.engineId === 'data-studio') {
        const res = runDataStudioOperation(t.operationId, this.inputText(), params);
        this.outputText.set(res.text);
        this.stats.set(res.stats);
      } else if (t.engineId === 'pdf-lib') {
        const adapter = await this.engines.resolve('pdf-lib');
        const res = await adapter.execute(t.operationId, {
          files: [],
          params,
          signal: new AbortController().signal,
          onProgress: () => undefined,
        });
        const out = res.outputs[0];
        if (out) {
          const url = URL.createObjectURL(out.blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = out.fileName;
          a.click();
          setTimeout(() => URL.revokeObjectURL(url), 1000);
          this.outputText.set(`PDF generado y descargado: ${out.fileName} (${Math.round(out.blob.size / 1024)} KB)`);
        }
        this.stats.set(res.summary ?? {});
        this.warnings.set(res.warnings ?? []);
      } else {
        const res = runDevTextOperation(t.operationId, this.inputText(), params);
        this.outputText.set(res.text);
        this.stats.set(res.stats ?? {});
        this.warnings.set(res.warnings ?? []);
        this.renderedHtml.set(res.htmlPreview ? this.sanitizer.bypassSecurityTrustHtml(res.htmlPreview) : null);
      }
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'Error al procesar la entrada.');
    } finally {
      this.running.set(false);
    }
  }

  downloadOutput(): void {
    const content = this.outputText();
    if (!content) return;
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${this.tool().id}-resultado.txt`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
}
