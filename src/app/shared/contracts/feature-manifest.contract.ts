import { Type } from '@angular/core';
import { FileCategory } from '../../core/models/format.model';
import { ToolDefinition } from '../../core/models/tool.model';

export type FeatureExperienceKind =
  | 'transformer'
  | 'generator'
  | 'calculator'
  | 'inspector'
  | 'viewer'
  | 'editor'
  | 'comparator'
  | 'capturer'
  | 'playground';

export interface FeatureCapabilities {
  readonly preview: boolean;
  readonly batch: boolean;
  readonly pipeline: boolean;
  readonly offline: boolean;
}

export interface FeatureManifest {
  readonly id: string;
  readonly title: string;
  readonly shortDescription: string;
  readonly category: FileCategory;
  readonly experienceKind: FeatureExperienceKind;
  readonly route: string;
  readonly capabilities: FeatureCapabilities;
  readonly loadComponent: () => Promise<Type<unknown>>;
}

export interface FeatureEntry {
  readonly definition: ToolDefinition;
  readonly manifest: FeatureManifest;
}
