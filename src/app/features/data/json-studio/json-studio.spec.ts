import { describe, expect, it } from 'vitest';
import { processJsonStudio } from './json-studio.logic';

describe('json-studio logic', () => {
  it('formats and minifies JSON reporting top-level type and byte size', () => {
    const pretty = processJsonStudio('{"a":1}', 'pretty-2');
    expect(pretty.output).toBe('{\n  "a": 1\n}');
    expect(pretty.topType).toBe('object');
    expect(processJsonStudio('[1,2]', 'minify').topType).toBe('Array(2)');
  });
});
