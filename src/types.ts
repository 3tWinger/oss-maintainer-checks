export type RuleStatus = 'pass' | 'warn' | 'fail' | 'skip';
export type RuleSeverity = 'info' | 'warning' | 'error';

export interface RuleResult {
  id: string;
  title: string;
  status: RuleStatus;
  severity: RuleSeverity;
  message: string;
  suggestions: string[];
}

export interface PullRequestData {
  title: string;
  body: string;
  changedFiles: string[];
  baseSha?: string;
  headSha?: string;
}

export interface ActionConfig {
  requireConventionalTitle: boolean;
  minDescriptionLength: number;
  requireChangelog: boolean;
  changelogPath: string;
  failOnWarnings: boolean;
  ignoredPaths: string[];
}

export interface RuleContext {
  config: ActionConfig;
  pullRequest: PullRequestData;
}

export interface ReportSummary {
  overallStatus: 'pass' | 'warn' | 'fail';
  passed: RuleResult[];
  warnings: RuleResult[];
  failures: RuleResult[];
  skipped: RuleResult[];
  nextSteps: string[];
}
