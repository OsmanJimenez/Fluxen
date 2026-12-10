import { describe, expect, it } from 'vitest';
import { generateUrlSlug } from './slug-generator.logic';
describe('slug-generator logic', () => {
  it('transforms input accurately', () => {
    expect(generateUrlSlug("Guía Rápida: Angular 22!")).toBe("guia-rapida-angular-22");
  });
});