import { normalizeBody } from './utils';
import type { RuleContext, RuleResult } from '../types';

export const evaluatePrDescriptionRule = ({ config, pullRequest }: RuleContext): RuleResult => {
  const normalizedBody = normalizeBody(pullRequest.body);

  if (normalizedBody.length >= config.minDescriptionLength) {
    return {
      id: 'pr-description',
      title: 'PR description quality',
      status: 'pass',
      severity: 'info',
      message: `PR description meets the minimum length of ${config.minDescriptionLength} characters.`,
      suggestions: [],
    };
  }

  return {
    id: 'pr-description',
    title: 'PR description quality',
    status: 'fail',
    severity: 'error',
    message: `PR description is too short. Minimum length is ${config.minDescriptionLength} characters after trimming whitespace.`,
    suggestions: [
      'Explain the user-facing or maintainer-facing change.',
      'Describe how the change was tested or why tests are not needed.',
      'Call out rollout risks, migration notes, or follow-up work.',
    ],
  };
};
