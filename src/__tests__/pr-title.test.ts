import { describe, expect, it } from 'vitest';

import { evaluatePrTitleRule } from '../rules/pr-title';
import { createContext } from './helpers';

describe('evaluatePrTitleRule', () => {
  it('passes for conventional commit titles with scope', () => {
    const result = evaluatePrTitleRule(
      createContext({
        pullRequest: { title: 'feat(api): add endpoint validation' },
      }),
    );

    expect(result.status).toBe('pass');
  });

  it('passes for breaking change titles', () => {
    const result = evaluatePrTitleRule(
      createContext({
        pullRequest: { title: 'fix!: rename config keys' },
      }),
    );

    expect(result.status).toBe('pass');
  });

  it('fails for non-conventional titles', () => {
    const result = evaluatePrTitleRule(
      createContext({
        pullRequest: { title: 'Update PR checks' },
      }),
    );

    expect(result.status).toBe('fail');
    expect(result.suggestions).not.toHaveLength(0);
  });

  it('skips when title enforcement is disabled', () => {
    const result = evaluatePrTitleRule(
      createContext({
        config: { requireConventionalTitle: false },
      }),
    );

    expect(result.status).toBe('skip');
  });
});
