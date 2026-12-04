import { Injectable, inject, signal } from '@angular/core';
import { BrowserCapabilitiesService } from '../capabilities/browser-capabilities.service';
import { ProcessingOutputItem, ProcessingTaskState } from '../models/task.model';
import { ToolDefinition } from '../models/tool.model';
import { EngineRegistryService } from '../registries/engine-registry.service';
import { PreferencesService } from '../storage/preferences.service';

@Injectable({ providedIn: 'root' })
export class ProcessingOrchestratorService {
  private readonly engines = inject(EngineRegistryService);
  private readonly capabilities = inject(BrowserCapabilitiesService);
  private readonly preferences = inject(PreferencesService);

  private activeController: AbortController | null = null;
  private activeObjectUrls: string[] = [];

  readonly task = signal<ProcessingTaskState | null>(null);

  async run(
    tool: ToolDefinition,
    files: readonly File[],
    params: Readonly<Record<string, unknown>>
  ): Promise<ProcessingTaskState> {
    this.cancelActive();
    this.revokeObjectUrls();

    const validationError = this.validate(tool, files);
    const inputTotalBytes = files.reduce((acc, f) => acc + f.size, 0);
    const taskId = `task-${Date.now()}`;

    if (validationError) {
      const errorState: ProcessingTaskState = {
        id: taskId,
        toolId: tool.id,
        status: 'error',
        progress: { mode: 'determinate', percent: 0, stage: 'Validación fallida' },
        startedAt: Date.now(),
        durationMs: 0,
        inputTotalBytes,
        outputTotalBytes: 0,
        outputs: [],
        summary: {},
        warnings: [],
        report: null,
        errorMessage: validationError,
      };
      this.task.set(errorState);
      return errorState;
    }

    const controller = new AbortController();
    this.activeController = controller;
    const startedAt = performance.now();

    this.task.set({
      id: taskId,
      toolId: tool.id,
      status: 'running',
      progress: { mode: 'indeterminate', stage: 'Cargando motor local...' },
      startedAt: Date.now(),
      durationMs: null,
      inputTotalBytes,
      outputTotalBytes: 0,
      outputs: [],
      summary: {},
      warnings: [],
      report: null,
      errorMessage: null,
    });

    this.preferences.recordRecent(tool.id);

    try {
      const adapter = await this.engines.resolve(tool.engineId);
      if (controller.signal.aborted) {
        throw new DOMException('Operación cancelada por el usuario.', 'AbortError');
      }

      const result = await adapter.execute(tool.operationId, {
        files,
        params,
        signal: controller.signal,
        onProgress: (progress) => {
          this.task.update((prev) => (prev && prev.id === taskId ? { ...prev, progress } : prev));
        },
      });

      if (controller.signal.aborted) {
        throw new DOMException('Operación cancelada por el usuario.', 'AbortError');
      }

      const outputs: ProcessingOutputItem[] = result.outputs.map((out, idx) => {
        const objectUrl =
          typeof URL !== 'undefined' && typeof URL.createObjectURL === 'function'
            ? URL.createObjectURL(out.blob)
            : '';
        if (objectUrl) {
          this.activeObjectUrls.push(objectUrl);
        }
        return {
          ...out,
          id: `${taskId}-out-${idx}`,
          objectUrl,
          originalSizeBytes: files.length === result.outputs.length ? files[idx]?.size : undefined,
        };
      });

      const outputTotalBytes = outputs.reduce((acc, item) => acc + item.blob.size, 0);
      const durationMs = Math.max(1, Math.round(performance.now() - startedAt));

      const completedState: ProcessingTaskState = {
        id: taskId,
        toolId: tool.id,
        status: 'completed',
        progress: { mode: 'determinate', percent: 100, stage: 'Completado localmente' },
        startedAt: Date.now(),
        durationMs,
        inputTotalBytes,
        outputTotalBytes,
        outputs,
        summary: result.summary ?? {},
        warnings: result.warnings ?? [],
        report: result.report ?? null,
        errorMessage: null,
      };
      this.task.set(completedState);
      return completedState;
    } catch (err: unknown) {
      const isAbort =
        (err instanceof DOMException && err.name === 'AbortError') ||
        (err instanceof Error && err.name === 'AbortError');
      const durationMs = Math.max(1, Math.round(performance.now() - startedAt));
      const message = isAbort
        ? 'Operación cancelada por el usuario.'
        : err instanceof Error
          ? err.message
          : 'Ocurrió un error inesperado al procesar el archivo.';

      const failedState: ProcessingTaskState = {
        id: taskId,
        toolId: tool.id,
        status: isAbort ? 'cancelled' : 'error',
        progress: { mode: 'determinate', percent: 0, stage: isAbort ? 'Cancelado' : 'Error' },
        startedAt: Date.now(),
        durationMs,
        inputTotalBytes,
        outputTotalBytes: 0,
        outputs: [],
        summary: {},
        warnings: [],
        report: null,
        errorMessage: message,
      };
      this.task.set(failedState);
      return failedState;
    } finally {
      if (this.activeController === controller) {
        this.activeController = null;
      }
    }
  }

  cancelActive(): void {
    if (this.activeController) {
      this.activeController.abort();
      this.activeController = null;
    }
  }

  clearTask(): void {
    this.cancelActive();
    this.revokeObjectUrls();
    this.task.set(null);
  }

  downloadOutput(item: ProcessingOutputItem): void {
    if (typeof document === 'undefined' || !item.objectUrl) return;
    const anchor = document.createElement('a');
    anchor.href = item.objectUrl;
    anchor.download = item.fileName;
    anchor.rel = 'noopener';
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
  }

  async downloadAllAsZip(outputs: readonly ProcessingOutputItem[], zipName = 'fluxen-resultados.zip'): Promise<void> {
    if (outputs.length === 0) return;
    const adapter = await this.engines.resolve('zip-js');
    const files = outputs.map((item) => new File([item.blob], item.fileName, { type: item.mimeType }));
    const controller = new AbortController();
    const res = await adapter.execute('create-zip', {
      files,
      params: { archiveName: zipName, level: 5 },
      signal: controller.signal,
      onProgress: () => undefined,
    });
    const zipOutput = res.outputs[0];
    if (!zipOutput || typeof URL === 'undefined') return;
    const url = URL.createObjectURL(zipOutput.blob);
    try {
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = zipOutput.fileName;
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
    } finally {
      setTimeout(() => URL.revokeObjectURL(url), 5000);
    }
  }

  private validate(tool: ToolDefinition, files: readonly File[]): string | null {
    if (files.length < tool.minFiles) {
      return tool.minFiles === 1
        ? 'Selecciona al menos un archivo para continuar.'
        : `Esta herramienta requiere al menos ${tool.minFiles} archivos.`;
    }
    if (files.length > tool.maxFiles) {
      return `Se superó el límite de ${tool.maxFiles} archivos simultáneos para esta operación.`;
    }
    const missing = this.capabilities.getMissingCapabilities(tool.requiredCapabilities);
    if (missing.length > 0) {
      return `Tu navegador no dispone de las capacidades requeridas: ${missing.join(', ')}.`;
    }
    return null;
  }

  private revokeObjectUrls(): void {
    if (typeof URL !== 'undefined' && typeof URL.revokeObjectURL === 'function') {
      for (const url of this.activeObjectUrls) {
        URL.revokeObjectURL(url);
      }
    }
    this.activeObjectUrls = [];
  }
}

