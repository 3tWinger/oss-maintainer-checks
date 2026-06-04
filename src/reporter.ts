import type { ReportSummary, RuleResult } from './types';

const STATUS_LABELS: Record<RuleResult['status'], string> = {
  pass: 'Passed',
  warn: 'Warning',
  fail: 'Failed',
  skip: 'Skipped',
};

export const summarizeResults = (
  results: RuleResult[],
  failOnWarnings: boolean,
): ReportSummary => {
  const passed = results.filter((result) => result.status === 'pass');
  const warnings = results.filter((result) => result.status === 'warn');
  const failures = results.filter((result) => result.status === 'fail');
  const skipped = results.filter((result) => result.status === 'skip');

  const overallStatus: ReportSummary['overallStatus'] =
    failures.length > 0 ? 'fail' : warnings.length > 0 ? 'warn' : 'pass';

  const nextSteps = [
    ...failures.flatMap((result) => result.suggestions),
    ...warnings.flatMap((result) => result.suggestions),
  ];

  if (failOnWarnings && warnings.length > 0 && failures.length === 0) {
    nextSteps.unshift('Warnings are configured to fail this run. Resolve warning-level findings.');
  }

  return {
    overallStatus,
    passed,
    warnings,
    failures,
    skipped,
    nextSteps: [...new Set(nextSteps)],
  };
};

const renderResultList = (results: RuleResult[]): string[] =>
  results.map((result) => {
    const suggestions =
      result.suggestions.length > 0
        ? ` Suggestions: ${result.suggestions.map((item) => `"${item}"`).join(' ')}`
        : '';
    return `- **${result.title}**: ${result.message}${suggestions}`;
  });

export const createMarkdownReport = (summary: ReportSummary): string => {
  const lines: string[] = [
    '# oss-maintainer-checks report',
    '',
    `**Overall status:** \`${summary.overallStatus.toUpperCase()}\``,
    '',
  ];

  const sections: [string, RuleResult[]][] = [
    ['Passed checks', summary.passed],
    ['Warnings', summary.warnings],
    ['Failed checks', summary.failures],
    ['Skipped checks', summary.skipped],
  ];

  for (const [title, results] of sections) {
    lines.push(`## ${title}`, '');
    if (results.length === 0) {
      lines.push('- None', '');
      continue;
    }

    lines.push(...renderResultList(results), '');
  }

  lines.push('## Suggested next steps', '');
  if (summary.nextSteps.length === 0) {
    lines.push('- No follow-up required.');
  } else {
    lines.push(...summary.nextSteps.map((step) => `- ${step}`));
  }

  lines.push('');
  return lines.join('\n');
};

export const createConsoleReport = (summary: ReportSummary): string => {
  const sections = [
    `Overall status: ${summary.overallStatus.toUpperCase()}`,
    ...[...summary.passed, ...summary.warnings, ...summary.failures, ...summary.skipped].map(
      (result) => `[${STATUS_LABELS[result.status]}] ${result.title}: ${result.message}`,
    ),
  ];

  return sections.join('\n');
};
