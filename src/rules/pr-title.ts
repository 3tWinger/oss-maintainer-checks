import type { RuleContext, RuleResult } from '../types';

const CONVENTIONAL_TITLE_PATTERN =
  /^(feat|fix|docs|chore|refactor|test|ci|build|perf)(\([a-z0-9-]+\))?(!)?:\s.+$/i;

export const evaluatePrTitleRule = ({ config, pullRequest }: RuleContext): RuleResult => {
  if (!config.requireConventionalTitle) {
    return {
      id: 'pr-title',
      title: 'PR title format',
      status: 'skip',
      severity: 'info',
      message: 'Conventional title enforcement is disabled.',
      suggestions: [],
    };
  }

  const title = pullRequest.title.trim();
  if (CONVENTIONAL_TITLE_PATTERN.test(title)) {
    return {
      id: 'pr-title',
      title: 'PR title format',
      status: 'pass',
      severity: 'info',
      message: `PR title follows Conventional Commits: "${title}".`,
      suggestions: [],
    };
  }

  return {
    id: 'pr-title',
    title: 'PR title format',
    status: 'fail',
    severity: 'error',
    message:
      'PR title should follow Conventional Commits, for example "feat(api): add endpoint" or "fix!: change config format".',
    suggestions: [
      'Use one of: feat, fix, docs, chore, refactor, test, ci, build, or perf.',
      'Optionally add a scope like "feat(cli): improve output".',
      'Use "!" before the colon for breaking changes.',
    ],
  };
};
