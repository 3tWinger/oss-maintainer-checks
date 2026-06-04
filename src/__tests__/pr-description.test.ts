import { describe, expect, it } from 'vitest';

import { evaluatePrDescriptionRule } from '../rules/pr-description';
import { createContext } from './helpers';

describe('evaluatePrDescriptionRule', () => {
  it('passes when description meets the minimum length', () => {
    const result = evaluatePrDescriptionRule(createContext());

    expect(result.status).toBe('pass');
  });

  it('fails when description is too short', () => {
    const result = evaluatePrDescriptionRule(
      createContext({
        pullRequest: { body: 'short' },
      }),
    );

    expect(result.status).toBe('fail');
  });

  it('trims whitespace before checking description length', () => {
    const result = evaluatePrDescriptionRule(
      createContext({
        config: { minDescriptionLength: 10 },
        pullRequest: { body: '   enough text   ' },
      }),
    );

    expect(result.status).toBe('pass');
  });
});
