import { minimatch } from 'minimatch';

const DOC_PATTERNS = [
  '**/*.md',
  '**/*.mdx',
  'docs/**',
  '.github/ISSUE_TEMPLATE/**',
  '.github/pull_request_template.md',
];

const SOURCE_PATTERNS = ['src/**', 'lib/**', 'packages/**'];
const TEST_PATTERNS = [
  'test/**',
  'tests/**',
  '__tests__/**',
  '**/*.test.ts',
  '**/*.spec.ts',
  '**/*.test.js',
  '**/*.spec.js',
];

const PUBLIC_CONFIG_PATTERNS = [
  'package.json',
  'package-lock.json',
  'npm-shrinkwrap.json',
  'action.yml',
  '**/*.schema.json',
  'schemas/**',
  'src/config.ts',
  'src/index.ts',
  'src/types.ts',
];

export const isMatch = (filePath: string, patterns: string[]): boolean =>
  patterns.some((pattern) => minimatch(filePath, pattern, { dot: true }));

export const filterIgnoredFiles = (files: string[], ignoredPaths: string[]): string[] =>
  files.filter((file) => !isMatch(file, ignoredPaths));

export const isDocsOnlyChange = (files: string[]): boolean =>
  files.length > 0 && files.every((file) => isMatch(file, DOC_PATTERNS));

export const hasSourceChanges = (files: string[]): boolean => isMatchInFiles(files, SOURCE_PATTERNS);

export const hasTestChanges = (files: string[]): boolean => isMatchInFiles(files, TEST_PATTERNS);

export const hasChangelogChange = (files: string[], changelogPath: string): boolean =>
  files.some((file) => file === changelogPath);

export const hasChangelogRelevantChanges = (files: string[]): boolean => {
  if (isDocsOnlyChange(files)) {
    return false;
  }

  return isMatchInFiles(files, SOURCE_PATTERNS) || hasPublicConfigChanges(files);
};

export const hasPublicConfigChanges = (files: string[]): boolean =>
  isMatchInFiles(files, PUBLIC_CONFIG_PATTERNS);

export const normalizeBody = (body: string): string => body.replace(/\s+/g, ' ').trim();

const isMatchInFiles = (files: string[], patterns: string[]): boolean =>
  files.some((file) => isMatch(file, patterns));
