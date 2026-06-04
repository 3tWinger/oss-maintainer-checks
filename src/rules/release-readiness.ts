import type { RuleContext, RuleResult } from '../types';
import { hasPublicConfigChanges, isDocsOnlyChange } from './utils';

export const evaluateReleaseReadinessRule = ({ pullRequest }: RuleContext): RuleResult => {
  const { changedFiles } = pullRequest;

  if (changedFiles.length === 0) {
    return {
      id: 'release-readiness',
      title: 'Release readiness',
      status: 'skip',
      severity: 'info',
      message: 'Changed files were unavailable, so release-readiness guidance was skipped.',
      suggestions: [],
    };
  }

  if (isDocsOnlyChange(changedFiles)) {
    return {
      id: 'release-readiness',
      title: 'Release readiness',
      status: 'skip',
      severity: 'info',
      message: 'Docs-only changes do not need release-readiness follow-up.',
      suggestions: [],
    };
  }

  if (!hasPublicConfigChanges(changedFiles)) {
    return {
      id: 'release-readiness',
      title: 'Release readiness',
      status: 'pass',
      severity: 'info',
      message: 'No package manifest, public API, action metadata, or config schema changes were detected.',
      suggestions: [],
    };
  }

  return {
    id: 'release-readiness',
    title: 'Release readiness',
    status: 'warn',
    severity: 'warning',
    message:
      'This PR touches release-sensitive files such as package metadata, public API entrypoints, action metadata, or configuration schema.',
    suggestions: [
      'Confirm whether a release note entry should be added.',
      'Check whether versioning or migration guidance is needed.',
      'Verify README, examples, and public-facing docs still match the shipped behavior.',
    ],
  };
};
