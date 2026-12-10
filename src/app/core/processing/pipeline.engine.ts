import { runDataStudioOperation } from '../../engines/data/data-studio.engine';
import { runDevTextOperation } from '../../engines/dev/dev-text.engine';

export type PipelineArtifactKind = 'text' | 'json' | 'csv' | 'html' | 'markdown';

export interface PipelineStepDef {
  readonly id: string;
  readonly operationId: string;
  readonly label: string;
  readonly engine: 'dev-text' | 'data-studio';
  readonly accepts: PipelineArtifactKind;
  readonly produces: PipelineArtifactKind;
  readonly params?: Readonly<Record<string, unknown>>;
}

export interface PipelineStepTrace {
  readonly stepId: string;
  readonly label: string;
  readonly outputPreview: string;
  readonly durationMs: number;
  readonly status: 'ok' | 'error';
  readonly error?: string;
}

export interface PipelineRunResult {
  readonly finalOutput: string;
  readonly traces: readonly PipelineStepTrace[];
  readonly succeeded: boolean;
}

export const PIPELINE_OPERATIONS: readonly Omit<PipelineStepDef, 'id'>[] = [
  { operationId: 'trim-whitespace', label: 'Recortar espacios por línea', engine: 'dev-text', accepts: 'text', produces: 'text' },
  { operationId: 'remove-empty-lines', label: 'Eliminar líneas vacías', engine: 'dev-text', accepts: 'text', produces: 'text' },
  { operationId: 'remove-duplicate-lines', label: 'Eliminar líneas duplicadas', engine: 'dev-text', accepts: 'text', produces: 'text' },
  { operationId: 'sort-lines', label: 'Ordenar líneas (A–Z)', engine: 'dev-text', accepts: 'text', produces: 'text' },
  { operationId: 'text-cleaner', label: 'Limpiar texto y etiquetas', engine: 'dev-text', accepts: 'text', produces: 'text' },
  { operationId: 'title-case', label: 'Convertir a Title Case', engine: 'dev-text', accepts: 'text', produces: 'text' },
  { operationId: 'slug-generator', label: 'Convertir a Slug URL', engine: 'dev-text', accepts: 'text', produces: 'text' },
  { operationId: 'url-cleaner', label: 'Limpiar rastreadores UTM', engine: 'dev-text', accepts: 'text', produces: 'text' },
  { operationId: 'base64', label: 'Codificar en Base64', engine: 'dev-text', accepts: 'text', produces: 'text' },
  { operationId: 'json-formatter', label: 'Formatear JSON', engine: 'dev-text', accepts: 'json', produces: 'json' },
  { operationId: 'json-sort-keys', label: 'Ordenar claves JSON', engine: 'dev-text', accepts: 'json', produces: 'json' },
  { operationId: 'json-to-typescript', label: 'Generar interfaces TypeScript', engine: 'dev-text', accepts: 'json', produces: 'text' },
  { operationId: 'json-to-sql', label: 'Generar INSERT SQL desde JSON', engine: 'dev-text', accepts: 'json', produces: 'text' },
  { operationId: 'csv-cleaner', label: 'Limpiar celdas vacías CSV', engine: 'data-studio', accepts: 'csv', produces: 'csv' },
  { operationId: 'csv-duplicates', label: 'Eliminar filas duplicadas CSV', engine: 'data-studio', accepts: 'csv', produces: 'csv' },
  { operationId: 'csv-to-sql', label: 'Convertir CSV a SQL', engine: 'data-studio', accepts: 'csv', produces: 'text' },
  { operationId: 'markdown-formatter', label: 'Formatear Markdown', engine: 'dev-text', accepts: 'markdown', produces: 'markdown' },
  { operationId: 'markdown-to-html', label: 'Convertir Markdown a HTML', engine: 'dev-text', accepts: 'markdown', produces: 'html' },
];

export function canConnectSteps(prev: PipelineArtifactKind, nextAccepts: PipelineArtifactKind): boolean {
  if (nextAccepts === 'text') return true;
  return prev === nextAccepts;
}

export function executeTextPipeline(
  initialInput: string,
  steps: readonly PipelineStepDef[]
): PipelineRunResult {
  let current = initialInput;
  const traces: PipelineStepTrace[] = [];

  for (const step of steps) {
    const t0 = performance.now();
    try {
      if (step.engine === 'data-studio') {
        const res = runDataStudioOperation(step.operationId, current, step.params ?? {});
        current = res.text;
      } else {
        const res = runDevTextOperation(step.operationId, current, step.params ?? {});
        current = res.text;
      }
      traces.push({
        stepId: step.id,
        label: step.label,
        outputPreview: current.slice(0, 260),
        durationMs: Math.max(1, Math.round(performance.now() - t0)),
        status: 'ok',
      });
    } catch (err) {
      traces.push({
        stepId: step.id,
        label: step.label,
        outputPreview: '',
        durationMs: Math.max(1, Math.round(performance.now() - t0)),
        status: 'error',
        error: err instanceof Error ? err.message : 'Error en paso de flujo.',
      });
      return { finalOutput: current, traces, succeeded: false };
    }
  }

  return { finalOutput: current, traces, succeeded: true };
}
