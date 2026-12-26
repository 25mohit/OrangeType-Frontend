# Contributing to OrangeType

Thanks for your interest in improving OrangeType. We want contributions to solve real problems for typing-practice users, not merely increase contribution counts.

## Before starting

- Check existing issues and pull requests for the same problem.
- Understand the behavior and scope; use local or demo data. Do not use real accounts, production credentials, or private data.
- If licensing has not yet been finalized, wait for the maintainer to confirm that the proposed contribution can be accepted under the project's license.
- For changes requiring a private backend, describe the dependency instead of assuming external contributors have access.

## Development and review

1. Start from `develop`, create a focused branch in your fork, and follow the setup instructions in the README.
2. Reproduce the problem or describe the behavior change.
3. Make the smallest coherent change and include a regression test when practical.
4. Run the relevant checks: `npm test`, `npm run lint`, `npm run typecheck`, and `npm run build` as appropriate. Explain any checks you could not run.
5. Open one focused PR targeting `develop`. Summarize the user impact, implementation, tests, and before/after evidence where applicable. Disclose material AI assistance and be prepared to explain every change yourself.

## Useful contribution areas

- Keyboard navigation and accessible typing/results interactions.
- Deterministic tests for typing-engine utilities.
- Documentation and local-development improvements.
- UI reliability and performance fixes with reproducible evidence.

Report suspected security vulnerabilities privately to the maintainer; do not post credentials, exploit details, or user data in public issues or PRs.
