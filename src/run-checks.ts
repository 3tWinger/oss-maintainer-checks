import { evaluateChangelogRule } from './rules/changelog';
import { evaluatePrDescriptionRule } from './rules/pr-description';
import { evaluatePrTitleRule } from './rules/pr-title';
import { evaluateReleaseReadinessRule } from './rules/release-readiness';
import { evaluateTestsChangedRule } from './rules/tests-changed';
import type { RuleContext, RuleResult } from './types';

export const runChecks = (context: RuleContext): RuleResult[] => [
  evaluatePrTitleRule(context),
  evaluatePrDescriptionRule(context),
  evaluateChangelogRule(context),
  evaluateTestsChangedRule(context),
  evaluateReleaseReadinessRule(context),
];
