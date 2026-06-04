import type { ActionConfig } from './types';

export const DEFAULT_CONFIG: ActionConfig = {
  requireConventionalTitle: true,
  minDescriptionLength: 30,
  requireChangelog: false,
  changelogPath: 'CHANGELOG.md',
  failOnWarnings: false,
  ignoredPaths: [],
};

export interface RawInputs {
  'require-conventional-title'?: string;
  'min-description-length'?: string;
  'require-changelog'?: string;
  'changelog-path'?: string;
  'fail-on-warnings'?: string;
  'ignored-paths'?: string;
}

const parseBoolean = (value: string | undefined, defaultValue: boolean): boolean => {
  if (value === undefined || value.trim() === '') {
    return defaultValue;
  }

  const normalized = value.trim().toLowerCase();
  if (normalized === 'true') {
    return true;
  }

  if (normalized === 'false') {
    return false;
  }

  throw new Error(`Expected a boolean value but received "${value}". Use "true" or "false".`);
};

const parseInteger = (value: string | undefined, defaultValue: number, minimum: number): number => {
  if (value === undefined || value.trim() === '') {
    return defaultValue;
  }

  const parsed = Number.parseInt(value, 10);
  if (Number.isNaN(parsed) || parsed < minimum) {
    throw new Error(`Expected an integer greater than or equal to ${minimum}, received "${value}".`);
  }

  return parsed;
};

const parseIgnoredPaths = (value: string | undefined): string[] => {
  if (value === undefined || value.trim() === '') {
    return [];
  }

  return value
    .split(',')
    .map((item) => item.trim())
    .filter((item) => item.length > 0);
};

export const parseConfig = (inputs: RawInputs): ActionConfig => {
  const changelogPathInput = inputs['changelog-path']?.trim();

  return {
    requireConventionalTitle: parseBoolean(
      inputs['require-conventional-title'],
      DEFAULT_CONFIG.requireConventionalTitle,
    ),
    minDescriptionLength: parseInteger(
      inputs['min-description-length'],
      DEFAULT_CONFIG.minDescriptionLength,
      0,
    ),
    requireChangelog: parseBoolean(inputs['require-changelog'], DEFAULT_CONFIG.requireChangelog),
    changelogPath:
      changelogPathInput && changelogPathInput.length > 0
        ? changelogPathInput
        : DEFAULT_CONFIG.changelogPath,
    failOnWarnings: parseBoolean(inputs['fail-on-warnings'], DEFAULT_CONFIG.failOnWarnings),
    ignoredPaths: parseIgnoredPaths(inputs['ignored-paths']),
  };
};
