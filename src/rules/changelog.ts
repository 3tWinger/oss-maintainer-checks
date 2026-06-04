import type { RuleContext, RuleResult } from '../types';
import { hasChangelogChange, hasChangelogRelevantChanges, isDocsOnlyChange } from './utils';

export const evaluateChangelogRule = ({ config, pullRequest }: RuleContext): RuleResult => {
  const { changedFiles } = pullRequest;

  if (changedFiles.length === 0) {
    return {
      id: 'changelog',
      title: 'Changelog coverage',
      status: 'skip',
      severity: 'info',
      message: 'Changed files were unavailable, so changelog guidance was skipped.',
      suggestions: [],
    };
  }

  if (isDocsOnlyChange(changedFiles)) {
    return {
      id: 'changelog',
      title: 'Changelog coverage',
      status: 'skip',
      severity: 'info',
      message: 'Docs-only changes do not require a changelog update.',
      suggestions: [],
    };
  }

  if (!hasChangelogRelevantChanges(changedFiles)) {
    return {
      id: 'changelog',
      title: 'Changelog coverage',
      status: 'skip',
      severity: 'info',
      message: 'No changelog-relevant files were changed.',
      suggestions: [],
    };
  }

  if (hasChangelogChange(changedFiles, config.changelogPath)) {
    return {
      id: 'changelog',
      title: 'Changelog coverage',
      status: 'pass',
      severity: 'info',
      message: `Changelog file "${config.changelogPath}" was updated.`,
      suggestions: [],
    };
  }

  return {
    id: 'changelog',
    title: 'Changelog coverage',
    status: config.requireChangelog ? 'fail' : 'warn',
    severity: config.requireChangelog ? 'error' : 'warning',
    message: `This PR changes code or maintainer-visible configuration, but "${config.changelogPath}" was not updated.`,
    suggestions: [
      `Add a brief entry to "${config.changelogPath}" describing the maintainer-relevant impact.`,
      'If no changelog entry is needed, mention the reason in the PR description.',
    ],
  };
};
