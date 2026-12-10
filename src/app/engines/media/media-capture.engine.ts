import {
  EngineAdapter,
  EngineDescriptor,
  EngineExecutionContext,
  EngineResult,
} from '../../core/models/engine.model';

export class MediaCaptureEngine implements EngineAdapter {
  constructor(readonly descriptor: EngineDescriptor) {}

  async execute(operationId: string, context: EngineExecutionContext): Promise<EngineResult> {
    context.onProgress({ mode: 'indeterminate', stage: 'Preparando captura multimedia local...' });
    return {
      outputs: [],
      summary: { Modo: operationId },
      warnings: ['Utiliza los controles interactivos de grabación en pantalla para solicitar permisos y capturar localmente.'],
    };
  }
}
