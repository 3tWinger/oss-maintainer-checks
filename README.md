# oss-maintainer-checks

`oss-maintainer-checks` is a GitHub Action designed for small and growing open-source projects that want automated PR hygiene and release readiness checks without building a large custom maintainer workflow.

The project helps maintainers catch weak PR titles, missing context, changelog gaps, missing test signals, and release-sensitive changes before they become review debt. It is still in an early `0.1.0` stage, but it is ready to support small OSS repositories that want a practical default policy.

## Why maintainers use it

- Reduce repetitive PR triage and release prep work.
- Encourage contributors to provide clearer context, testing notes, and release signals.
- Keep configuration simple with sensible defaults and warning-first checks.
- Run checks locally in unit tests without needing live GitHub API access.

## Installation

Reference the action from your repository after publishing a tag:

```yaml
- uses: 3tWinger/oss-maintainer-checks@v0.1.0
```

This action is intended to run on pull requests and works best when the workflow checks out the repository with enough history for `git diff`.

## Minimal workflow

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
```

## Strict mode example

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
          require-changelog: true
          fail-on-warnings: true
          min-description-length: 80
          ignored-paths: 'examples/**,docs/generated/**'
```

## Inputs

| Input | Default | Description |
| --- | --- | --- |
| `require-conventional-title` | `true` | Require PR titles to follow Conventional Commits. |
| `min-description-length` | `30` | Minimum PR body length after trimming whitespace. |
| `require-changelog` | `false` | Fail instead of warn when changelog-relevant changes skip `CHANGELOG.md`. |
| `changelog-path` | `CHANGELOG.md` | Path to the changelog file to enforce. |
| `fail-on-warnings` | `false` | Promote warnings to a failing workflow result. |
| `ignored-paths` | empty | Comma-separated glob list excluded from file-based checks. |

## Rules

| Rule | Default behavior | Result level |
| --- | --- | --- |
| PR title | Enforces Conventional Commits with optional scope and breaking marker | `fail` |
| PR description | Requires at least 30 trimmed characters | `fail` |
| Changelog | Warns when code or public config changes skip `CHANGELOG.md` | `warn` or `fail` |
| Tests changed | Warns when source changes do not include test updates | `warn` |
| Release readiness | Warns when release-sensitive files change | `warn` |

Detailed rule notes live in [docs/rules.md](docs/rules.md).

## Output

The action writes:

- A Markdown report to the GitHub Actions job summary.
- A readable console report for logs.
- A failing exit code when a hard failure exists, or when warnings exist and `fail-on-warnings: true`.

Example summary:

```md
# oss-maintainer-checks report

**Overall status:** `WARN`

## Passed checks
- **PR title format**: PR title follows Conventional Commits: "feat: add checks".

## Warnings
- **Test coverage signal**: Source files changed without any detected test updates.

## Failed checks
- None

## Suggested next steps
- Add or update tests under test/, tests/, __tests__/, or use *.test.* / *.spec.* naming.
```

## Local development

```bash
npm install
npm run lint
npm run typecheck
npm test
npm run build
```

Project examples are available in [examples/basic.yml](examples/basic.yml), [examples/strict.yml](examples/strict.yml), and [docs/examples.md](docs/examples.md).

## Roadmap

- Add richer monorepo path ownership checks.
- Add label-aware rule exemptions.
- Add optional machine-readable JSON output.
- Add optional release note fragment support.

## Contributing

Contributions are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) for setup, testing, and review expectations.

## Security

Please report vulnerabilities according to [SECURITY.md](SECURITY.md).

## License

Licensed under the [MIT License](LICENSE).
