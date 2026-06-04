import { describe, expect, it } from 'vitest';

import { evaluateTestsChangedRule } from '../rules/tests-changed';
import { createContext } from './helpers';

describe('evaluateTestsChangedRule', () => {
  it('passes when source and tests change together', () => {
    const result = evaluateTestsChangedRule(createContext());

    expect(result.status).toBe('pass');
  });

  it('warns when source changes without tests', () => {
    const result = evaluateTestsChangedRule(
      createContext({
        pullRequest: { changedFiles: ['src/index.ts'] },
      }),
    );

    expect(result.status).toBe('warn');
  });

  it('skips when no source changes are present', () => {
    const result = evaluateTestsChangedRule(
      createContext({
        pullRequest: { changedFiles: ['package.json'] },
      }),
    );

    expect(result.status).toBe('skip');
  });

  it('skips docs-only changes', () => {
    const result = evaluateTestsChangedRule(
      createContext({
        pullRequest: { changedFiles: ['docs/examples.md'] },
      }),
    );

    expect(result.status).toBe('skip');
  });
});
