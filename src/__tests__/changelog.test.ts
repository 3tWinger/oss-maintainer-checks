import { describe, expect, it } from 'vitest';

import { evaluateChangelogRule } from '../rules/changelog';
import { createContext } from './helpers';

describe('evaluateChangelogRule', () => {
  it('passes when changelog is updated', () => {
    const result = evaluateChangelogRule(createContext());

    expect(result.status).toBe('pass');
  });

  it('warns when source changes do not update changelog', () => {
    const result = evaluateChangelogRule(
      createContext({
        pullRequest: { changedFiles: ['src/index.ts'] },
      }),
    );

    expect(result.status).toBe('warn');
  });

  it('fails when changelog is required and missing', () => {
    const result = evaluateChangelogRule(
      createContext({
        config: { requireChangelog: true },
        pullRequest: { changedFiles: ['src/index.ts'] },
      }),
    );

    expect(result.status).toBe('fail');
  });

  it('skips for docs-only changes', () => {
    const result = evaluateChangelogRule(
      createContext({
        pullRequest: { changedFiles: ['docs/rules.md', 'README.md'] },
      }),
    );

    expect(result.status).toBe('skip');
  });
});
