import { describe, expect, it } from 'vitest';
import { ToolDefinition } from '../../core/models/tool.model';
import {
  CATEGORY_GROUPS,
  formatToolFormatsBadge,
  groupToolsBySubcategory,
  matchesIntent,
  resolveActionIcon,
  TOOL_INTENTS,
} from './catalog-discovery.model';

function mockTool(partial: Partial<ToolDefinition>): ToolDefinition {
  return {
    id: 'demo',
    name: 'Demo',
    shortDescription: 'Demo',
    description: 'Demo',
    category: 'images',
    icon: 'fx-image',
    inputFormats: ['png'],
    acceptAttribute: 'image/png',
    outputFormats: ['jpg'],
    minFiles: 1,
    maxFiles: 10,
    engineId: 'barcode',
    operationId: 'demo',
    operationType: 'convert',
    fidelity: 'lossless',
    limitations: [],
    requiredCapabilities: [],
    offlineCapable: true,
    requiresExternalNetwork: false,
    supportsBatch: false,
    supportsCancel: true,
    supportsRealProgress: false,
    supportsPreview: true,
    supportsPipeline: false,
    availability: 'available',
    parameters: [],
    keywords: [],
    ...partial,
  };
}

describe('catalog-discovery.model', () => {
  it('omits noisy TEXT->TEXT and *->BIN format badges while preserving real format pairs', () => {
    expect(formatToolFormatsBadge(mockTool({ inputFormats: ['text'], outputFormats: ['text'] }))).toBeNull();
    expect(formatToolFormatsBadge(mockTool({ inputFormats: ['*'], outputFormats: ['bin'] }))).toBeNull();
    expect(formatToolFormatsBadge(mockTool({ inputFormats: ['png'], outputFormats: ['jpg'] }))).toBe('PNG → JPG');
  });

  it('maps action-specific icons instead of falling back blindly to category icon', () => {
    expect(resolveActionIcon(mockTool({ id: 'image-crop' }))).toBe('fx-crop');
    expect(resolveActionIcon(mockTool({ id: 'image-compress' }))).toBe('fx-compress');
    expect(resolveActionIcon(mockTool({ id: 'exif-remover' }))).toBe('fx-lock');
  });

  it('classifies intents and covers all 14 categories across conceptual groups', () => {
    expect(TOOL_INTENTS.length).toBe(8);
    const totalCats = CATEGORY_GROUPS.reduce((sum, g) => sum + g.categories.length, 0);
    expect(totalCats).toBe(14);
    expect(matchesIntent(mockTool({ id: 'image-compress', operationType: 'compress' }), 'optimizar')).toBe(true);
    expect(matchesIntent(mockTool({ id: 'loan-calculator', category: 'utilities', operationType: 'generate' }), 'calcular')).toBe(true);
  });

  it('groups large categories into non-empty subcategories', () => {
    const tools = Array.from({ length: 12 }, (_, i) =>
      mockTool({ id: i < 6 ? `png-to-fmt-${i}` : `image-crop-${i}`, category: 'images' }),
    );
    const groups = groupToolsBySubcategory('images', tools);
    expect(groups.length).toBeGreaterThanOrEqual(2);
    expect(groups.every((g) => g.tools.length > 0)).toBe(true);
  });
});
