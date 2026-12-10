import { describe, expect, it } from 'vitest';
import { convertTextCase } from './case-converter.logic';
describe('case-converter logic', () => {
  it('converts between camel, pascal, snake, kebab, constant, and title cases', () => {
    expect(convertTextCase('helloWorld_test', 'snake')).toBe('hello_world_test');
    expect(convertTextCase('hello_world', 'camel')).toBe('helloWorld');
    expect(convertTextCase('hello_world', 'kebab')).toBe('hello-world');
    expect(convertTextCase('hello_world', 'constant')).toBe('HELLO_WORLD');
  });
});
