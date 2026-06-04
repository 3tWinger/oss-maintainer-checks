import { describe, expect, it } from 'vitest';

import { DEFAULT_CONFIG, parseConfig } from '../config';

describe('parseConfig', () => {
  it('uses defaults when inputs are empty', () => {
    expect(parseConfig({})).toEqual(DEFAULT_CONFIG);
  });

  it('parses booleans, integers, changelog path, and ignored paths', () => {
    expect(
      parseConfig({
        'require-conventional-title': 'false',
        'min-description-length': '48',
        'require-changelog': 'true',
        'changelog-path': 'docs/CHANGELOG.md',
        'fail-on-warnings': 'true',
        'ignored-paths': 'docs/**, examples/** ',
      }),
    ).toEqual({
      requireConventionalTitle: false,
      minDescriptionLength: 48,
      requireChangelog: true,
      changelogPath: 'docs/CHANGELOG.md',
      failOnWarnings: true,
      ignoredPaths: ['docs/**', 'examples/**'],
    });
  });

  it('throws for invalid boolean values', () => {
    expect(() => parseConfig({ 'require-changelog': 'yes' })).toThrow(/boolean/i);
  });

  it('throws for invalid integer values', () => {
    expect(() => parseConfig({ 'min-description-length': '-1' })).toThrow(/integer/i);
  });
});
