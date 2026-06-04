# Contributing

Thanks for helping improve `oss-maintainer-checks`.

## Development setup

```bash
npm install
npm run lint
npm run typecheck
npm test
npm run build
```

## Project expectations

- Keep rule logic pure and easy to unit test.
- Avoid introducing new runtime dependencies unless they materially improve maintainer experience.
- Update documentation and examples when behavior changes.
- Add or extend tests for every behavior change.

## Pull request checklist

- Use a Conventional Commit style PR title.
- Explain the problem, solution, testing, and any reviewer risks.
- Update `CHANGELOG.md` when the change affects users or maintainers.
- Ensure `npm run lint`, `npm run typecheck`, `npm test`, and `npm run build` pass locally.

## Code of conduct

This project follows [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).
