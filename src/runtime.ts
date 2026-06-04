import * as fs from 'node:fs';
import * as path from 'node:path';
import { execFileSync } from 'node:child_process';

import { filterIgnoredFiles } from './rules/utils';
import type { ActionConfig, PullRequestData } from './types';

interface PullRequestPayload {
  pull_request?: {
    title?: string;
    body?: string | null;
    base?: { sha?: string };
    head?: { sha?: string };
  };
}

export const getRawInputsFromEnvironment = (): Record<string, string | undefined> => ({
  'require-conventional-title': process.env.INPUT_REQUIRE_CONVENTIONAL_TITLE,
  'min-description-length': process.env.INPUT_MIN_DESCRIPTION_LENGTH,
  'require-changelog': process.env.INPUT_REQUIRE_CHANGELOG,
  'changelog-path': process.env.INPUT_CHANGELOG_PATH,
  'fail-on-warnings': process.env.INPUT_FAIL_ON_WARNINGS,
  'ignored-paths': process.env.INPUT_IGNORED_PATHS,
});

export const loadPullRequestData = (config: ActionConfig): PullRequestData => {
  const payload = loadEventPayload();
  const title = payload.pull_request?.title ?? '';
  const body = payload.pull_request?.body ?? '';
  const baseSha = payload.pull_request?.base?.sha;
  const headSha = payload.pull_request?.head?.sha;
  const changedFiles = filterIgnoredFiles(resolveChangedFiles(baseSha, headSha), config.ignoredPaths);

  return {
    title,
    body,
    changedFiles,
    ...(baseSha ? { baseSha } : {}),
    ...(headSha ? { headSha } : {}),
  };
};

const loadEventPayload = (): PullRequestPayload => {
  const eventPath = process.env.GITHUB_EVENT_PATH;
  if (!eventPath) {
    throw new Error('GITHUB_EVENT_PATH is not set. This action must run inside GitHub Actions.');
  }

  if (!fs.existsSync(eventPath)) {
    throw new Error(`GITHUB_EVENT_PATH does not exist: ${eventPath}`);
  }

  const raw = fs.readFileSync(eventPath, 'utf8');
  return JSON.parse(raw) as PullRequestPayload;
};

const resolveChangedFiles = (baseSha?: string, headSha?: string): string[] => {
  const repoRoot = process.env.GITHUB_WORKSPACE ?? process.cwd();

  const candidates: string[][] = [];
  if (baseSha && headSha) {
    candidates.push(['diff', '--name-only', baseSha, headSha]);
  }

  candidates.push(['diff', '--name-only', 'HEAD~1', 'HEAD']);

  for (const args of candidates) {
    try {
      const stdout = execFileSync('git', args, {
        cwd: repoRoot,
        encoding: 'utf8',
        stdio: ['ignore', 'pipe', 'ignore'],
      });
      const files = stdout
        .split(/\r?\n/)
        .map((file) => file.trim())
        .filter((file) => file.length > 0)
        .map((file) => normalizeFilePath(file));

      if (files.length > 0) {
        return files;
      }
    } catch {
      continue;
    }
  }

  return [];
};

const normalizeFilePath = (filePath: string): string => filePath.split(path.sep).join('/');
