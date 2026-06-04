import * as core from '@actions/core';

import { parseConfig } from './config';
import { createConsoleReport, createMarkdownReport, summarizeResults } from './reporter';
import { loadPullRequestData, getRawInputsFromEnvironment } from './runtime';
import { runChecks } from './run-checks';

const main = async (): Promise<void> => {
  try {
    const config = parseConfig(getRawInputsFromEnvironment());
    const pullRequest = loadPullRequestData(config);
    const results = runChecks({ config, pullRequest });
    const summary = summarizeResults(results, config.failOnWarnings);
    const markdownReport = createMarkdownReport(summary);
    const consoleReport = createConsoleReport(summary);

    core.info(consoleReport);
    await core.summary.addRaw(markdownReport).write();

    const hasFailures = summary.failures.length > 0;
    const warningFailure = config.failOnWarnings && summary.warnings.length > 0;

    if (hasFailures || warningFailure) {
      core.setFailed(
        hasFailures
          ? 'oss-maintainer-checks found failing PR hygiene checks.'
          : 'oss-maintainer-checks is configured to fail on warnings.',
      );
      return;
    }

    core.info('oss-maintainer-checks completed without blocking findings.');
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    core.setFailed(message);
  }
};

void main();
