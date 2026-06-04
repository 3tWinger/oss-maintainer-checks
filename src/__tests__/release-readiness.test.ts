import { describe, expect, it } from 'vitest';

import { evaluateReleaseReadinessRule } from '../rules/release-readiness';
import { createContext } from './helpers';

describe('evaluateReleaseReadinessRule', () => {
  it('warns when release-sensitive files change', () => {
    const result = evaluateReleaseReadinessRule(
      createContext({
        pullRequest: { changedFiles: ['package.json', 'src/index.ts'] },
      }),
    );

    expect(result.status).toBe('warn');
  });

  it('passes when only internal source files change', () => {
    const result = evaluateReleaseReadinessRule(
      createContext({
        pullRequest: { changedFiles: ['src/rules/pr-title.ts'] },
      }),
    );

    expect(result.status).toBe('pass');
  });

  it('skips docs-only changes', () => {
    const result = evaluateReleaseReadinessRule(
      createContext({
        pullRequest: { changedFiles: ['docs/rules.md'] },
      }),
    );

    expect(result.status).toBe('skip');
  });
});
