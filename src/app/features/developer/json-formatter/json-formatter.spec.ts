import { describe, expect, it } from 'vitest';
import { JSON_FORMATTER_MANIFEST } from './json-formatter.definition';
import { processJson } from './json-formatter.logic';

describe('Feature: json-formatter (Vertical Slice)', () => {
  it('declares an independent transformer manifest', () => {
    expect(JSON_FORMATTER_MANIFEST.id).toBe('json-formatter');
    expect(JSON_FORMATTER_MANIFEST.experienceKind).toBe('transformer');
  });

  it('formats, sorts keys recursively, minifies, and reports syntax errors accurately', () => {
    const formatted = processJson('{"b":1,"a":{"d":2,"c":3}}', { indent: '2', sortKeys: true });
    expect(formatted.valid).toBe(true);
    expect(formatted.output.indexOf('"a"')).toBeLessThan(formatted.output.indexOf('"b"'));
    expect(formatted.output.indexOf('"c"')).toBeLessThan(formatted.output.indexOf('"d"'));
    expect(formatted.keyCount).toBe(4);
    expect(formatted.depth).toBe(2);

    const min = processJson('{"a": 1, "b": 2}', { indent: 'minify', sortKeys: false });
    expect(min.output).toBe('{"a":1,"b":2}');

    const invalid = processJson('{"a": }', { indent: '2', sortKeys: false });
    expect(invalid.valid).toBe(false);
    expect(invalid.error).toBeTruthy();
  });
});
