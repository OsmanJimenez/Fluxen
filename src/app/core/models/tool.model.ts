import { EngineId } from './engine.model';
import { FileCategory } from './format.model';

export type ToolOperationType = 'convert' | 'compress' | 'transform' | 'extract' | 'pack' | 'inspect';
export type ToolAvailability = 'available' | 'experimental' | 'blocked' | 'planned';
export type ToolFidelity = 'lossless' | 'lossy' | 'structural';

export interface ToolParameterOption {
  readonly value: string;
  readonly label: string;
}

export interface ToolParameter {
  readonly key: string;
  readonly label: string;
  readonly type: 'number' | 'range' | 'select' | 'boolean' | 'text';
  readonly defaultValue: string | number | boolean;
  readonly min?: number;
  readonly max?: number;
  readonly step?: number;
  readonly unit?: string;
  readonly placeholder?: string;
  readonly hint?: string;
  readonly options?: readonly ToolParameterOption[];
}

export interface ToolDefinition {
  readonly id: string;
  readonly name: string;
  readonly shortDescription: string;
  readonly description: string;
  readonly category: FileCategory;
  readonly icon: string;
  readonly inputFormats: readonly string[];
  readonly acceptAttribute: string;
  readonly outputFormats: readonly string[];
  readonly minFiles: number;
  readonly maxFiles: number;
  readonly engineId: EngineId;
  readonly operationId: string;
  readonly operationType: ToolOperationType;
  readonly fidelity: ToolFidelity;
  readonly qualityLossWarning?: string;
  readonly limitations: readonly string[];
  readonly requiredCapabilities: readonly string[];
  readonly offlineCapable: boolean;
  readonly supportsBatch: boolean;
  readonly supportsCancel: boolean;
  readonly supportsRealProgress: boolean;
  readonly availability: ToolAvailability;
  readonly parameters: readonly ToolParameter[];
  readonly keywords: readonly string[];
  readonly featured?: boolean;
}

