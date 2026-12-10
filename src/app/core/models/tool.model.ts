import { EngineId } from './engine.model';
import { FileCategory } from './format.model';

export type ToolOperationType =
  | 'convert'
  | 'compress'
  | 'transform'
  | 'extract'
  | 'pack'
  | 'inspect'
  | 'calculate'
  | 'generate'
  | 'edit'
  | 'record'
  | 'request';
export type ToolAvailability = 'available' | 'experimental' | 'blocked' | 'planned';
export type ToolFidelity = 'lossless' | 'lossy' | 'structural';
export type ToolArchetype =
  | 'file-workspace'
  | 'text-transform'
  | 'calculator'
  | 'generator'
  | 'business-doc'
  | 'audio-synth'
  | 'recorder'
  | 'http-client'
  | 'playground'
  | 'pdf-session';

export interface ToolParameterOption {
  readonly value: string;
  readonly label: string;
}

export interface ToolParameter {
  readonly key: string;
  readonly label: string;
  readonly type: 'number' | 'range' | 'select' | 'boolean' | 'text' | 'color' | 'textarea';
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
  readonly secondaryCategories?: readonly FileCategory[];
  readonly icon: string;
  readonly archetype?: ToolArchetype;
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
  readonly requiresExternalNetwork?: boolean;
  readonly supportsBatch: boolean;
  readonly supportsCancel: boolean;
  readonly supportsRealProgress: boolean;
  readonly supportsPreview?: boolean;
  readonly supportsPipeline?: boolean;
  readonly availability: ToolAvailability;
  readonly parameters: readonly ToolParameter[];
  readonly keywords: readonly string[];
  readonly synonyms?: readonly string[];
  readonly sampleInput?: string;
  readonly inputPlaceholder?: string;
  readonly outputLanguage?: 'text' | 'json' | 'html' | 'css' | 'ts' | 'sql' | 'xml' | 'yaml' | 'markdown' | 'svg';
  readonly featured?: boolean;
}

