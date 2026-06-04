import type { RuleContext, RuleResult } from '../types';
import { hasSourceChanges, hasTestChanges, isDocsOnlyChange } from './utils';

export const evaluateTestsChangedRule = ({ pullRequest }: RuleContext): RuleResult => {
  const { changedFiles } = pullRequest;

  if (changedFiles.length === 0) {
    return {
      id: 'tests-changed',
      title: 'Test coverage signal',
      status: 'skip',
      severity: 'info',
      message: 'Changed files were unavailable, so the test coverage signal check was skipped.',
      suggestions: [],
    };
  }

  if (isDocsOnlyChange(changedFiles)) {
    return {
      id: 'tests-changed',
      title: 'Test coverage signal',
      status: 'skip',
      severity: 'info',
      message: 'Docs-only changes do not require test updates.',
      suggestions: [],
    };
  }

  if (!hasSourceChanges(changedFiles)) {
    return {
      id: 'tests-changed',
      title: 'Test coverage signal',
      status: 'skip',
      severity: 'info',
      message: 'No source file changes were detected.',
      suggestions: [],
    };
  }

  if (hasTestChanges(changedFiles)) {
    return {
      id: 'tests-changed',
      title: 'Test coverage signal',
      status: 'pass',
      severity: 'info',
      message: 'Source changes include matching test updates.',
      suggestions: [],
    };
  }

  return {
    id: 'tests-changed',
    title: 'Test coverage signal',
    status: 'warn',
    severity: 'warning',
    message: 'Source files changed without any detected test updates.',
    suggestions: [
      'Add or update tests under test/, tests/, __tests__/, or use *.test.* / *.spec.* naming.',
      'If tests are not needed, explain the reason in the PR description so reviewers have context.',
    ],
  };
};
