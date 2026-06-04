import { DEFAULT_CONFIG } from '../config';
import type { ActionConfig, PullRequestData, RuleContext } from '../types';

interface ContextOverrides {
  config?: Partial<ActionConfig>;
  pullRequest?: Partial<PullRequestData>;
}

export const createContext = (
  overrides?: ContextOverrides,
): RuleContext => ({
  config: {
    ...DEFAULT_CONFIG,
    ...overrides?.config,
  },
  pullRequest: {
    title: 'feat: add new maintainer automation',
    body: 'This improves PR hygiene with a detailed summary and test notes.',
    changedFiles: ['src/index.ts', 'src/__tests__/index.test.ts', 'CHANGELOG.md'],
    ...overrides?.pullRequest,
  },
});
