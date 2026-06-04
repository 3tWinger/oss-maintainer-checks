# Examples

## Basic mode

Use the default settings when you want fast PR hygiene feedback without blocking on warning-level checks.

See [examples/basic.yml](../examples/basic.yml).

## Strict mode

Use strict mode when your project wants release-note discipline and warning-free PRs.

See [examples/strict.yml](../examples/strict.yml).

## Monorepo mode

For monorepos, keep the default rules and ignore generated or unrelated directories:

```yaml
name: PR checks

on:
  pull_request:
    types: [opened, edited, synchronize, reopened]

jobs:
  maintainer-checks:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
        with:
          fetch-depth: 0

      - uses: 3tWinger/oss-maintainer-checks@v0.1.0
        with:
          ignored-paths: 'packages/docs-site/**,packages/generated/**'
```

## Docs-only PR mode

Docs-only pull requests are skipped automatically for changelog, tests-changed, and release-readiness checks. A typical documentation workflow can stay minimal:

```yaml
name: Docs PR checks

on:
  pull_request:
    paths:
      - '**.md'
      - 'docs/**'

jobs:
  maintainer-checks:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
        with:
          fetch-depth: 0

      - uses: 3tWinger/oss-maintainer-checks@v0.1.0
        with:
          min-description-length: 20
```
