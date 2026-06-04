import { describe, expect, it } from 'vitest';

import { createConsoleReport, createMarkdownReport, summarizeResults } from '../reporter';
import type { RuleResult } from '../types';

const sampleResults: RuleResult[] = [
  {
    id: 'pass',
    title: 'Pass rule',
    status: 'pass',
    severity: 'info',
    message: 'All good.',
    suggestions: [],
  },
  {
    id: 'warn',
    title: 'Warn rule',
    status: 'warn',
    severity: 'warning',
    message: 'Needs attention.',
    suggestions: ['Add context'],
  },
  {
    id: 'fail',
    title: 'Fail rule',
    status: 'fail',
    severity: 'error',
    message: 'Blocking issue.',
    suggestions: ['Fix the title'],
  },
];

describe('reporter', () => {
  it('summarizes results into categories and deduplicates next steps', () => {
    const summary = summarizeResults(sampleResults, false);

    expect(summary.overallStatus).toBe('fail');
    expect(summary.passed).toHaveLength(1);
    expect(summary.warnings).toHaveLength(1);
    expect(summary.failures).toHaveLength(1);
    expect(summary.nextSteps).toEqual(['Fix the title', 'Add context']);
  });

  it('includes warning failure note when configured', () => {
    const summary = summarizeResults(
      [
        {
          id: 'warn',
          title: 'Warn rule',
          status: 'warn',
          severity: 'warning',
          message: 'Needs attention.',
          suggestions: ['Add tests'],
        },
      ],
      true,
    );

    expect(summary.nextSteps[0]).toMatch(/Warnings are configured to fail/);
  });

  it('renders markdown and console output', () => {
    const summary = summarizeResults(sampleResults, false);

    expect(createMarkdownReport(summary)).toContain('## Failed checks');
    expect(createConsoleReport(summary)).toContain('[Failed] Fail rule');
  });
});
