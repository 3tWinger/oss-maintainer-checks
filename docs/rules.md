# Rule reference

`oss-maintainer-checks` keeps each rule small, predictable, and unit-testable.

## PR title

Default behavior:

- Requires a Conventional Commit prefix.
- Accepts `feat`, `fix`, `docs`, `chore`, `refactor`, `test`, `ci`, `build`, and `perf`.
- Accepts optional scopes such as `feat(api): add endpoint`.
- Accepts breaking change syntax such as `feat!: replace config format`.

Failure guidance:

- Rename the PR title before merge.
- Keep the subject specific and reviewer-friendly.

## PR description

Default behavior:

- Fails when the PR body is empty or shorter than `30` characters after trimming whitespace.

Good descriptions should include:

- Why the change exists.
- How it was tested.
- Risks, rollout notes, or why tests are intentionally skipped.

## Changelog

Default behavior:

- When `src/**`, `lib/**`, `packages/**`, or release-facing config files change, the rule checks whether `CHANGELOG.md` changed too.
- Docs-only changes are skipped.
- Missing changelog updates produce a warning by default.
- Set `require-changelog: true` to make the rule fail instead.

Useful when:

- You want lightweight release-note hygiene without forcing every documentation PR to edit the changelog.

## Tests changed

Default behavior:

- Warns when source files change without any test file updates.
- Detects tests in `test/**`, `tests/**`, `__tests__/**`, `*.test.ts`, `*.spec.ts`, `*.test.js`, and `*.spec.js`.
- Skips docs-only changes.

This rule is advisory:

- It prompts maintainers to ask for tests or for a clear explanation in the PR body.

## Release readiness

Default behavior:

- Warns when package manifests, action metadata, public API entrypoints, or config schema files change.
- Produces a short checklist for release note and migration review.

Typical triggers:

- `package.json`
- `action.yml`
- `src/index.ts`
- `src/config.ts`
- `src/types.ts`
- `schemas/**`
- `*.schema.json`
