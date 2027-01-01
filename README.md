# OrangeType Frontend

[OrangeType](https://orangetype.in) is a typing-practice platform with live speed and accuracy feedback, test results, practice modes and social challenges. This repository contains the web frontend, built with Next.js, React, TypeScript, Tailwind CSS and Redux Toolkit.

## Status

The application code lives on the `develop` branch. The backend and production infrastructure are maintained separately. Independent local development for all authenticated and connected features is not yet supported; a demo/mock API is a planned improvement.

## Getting started

Use a maintained Node.js version compatible with Next.js and the project's test runner (Node.js 22 LTS or later recommended), plus npm.

```bash
git clone https://github.com/25mohit/OrangeType-Frontend.git
cd OrangeType-Frontend
git switch develop
npm ci
cp .env.example .env.local
npm run dev
```

Edit `.env.local` to point to a local or authorized development API before exercising API-dependent features. Never use real user data, a production credential, or an unauthorized production endpoint for development. Open http://localhost:3000 to view the local frontend.

## Checks

```bash
npm test
npm run lint
npm run typecheck
npm run build
```

The repository includes regression tests covering typing features, challenge timing, security configuration, and static pages. Some UI flows need the backend.

## Project layout

- `app/` — Next.js routes, layouts and interface components.
- `app/components/EngineV1/Thanos/` — typing-engine code and utilities.
- `slices/` — Redux state.
- `lib/` — API and other shared services.
- `test/` — regression tests.

## Contributing

First-time and experienced contributors are welcome. Start with the [open issues](https://github.com/25mohit/OrangeType-Frontend/issues) and [open pull requests](https://github.com/25mohit/OrangeType-Frontend/pulls) to avoid duplicating work. Issues marked **good first issue** or **help wanted** are useful starting points when available.

**Where to help:** Keyboard and screen-reader accessibility in typing and results screens; deterministic engine tests; UI reliability; local/demo API fixtures and documentation.

1. Read [CONTRIBUTING.md](CONTRIBUTING.md) and fork the repository from `develop`.
2. Reproduce the issue locally, or explain your proposed improvement and how to test it. For larger changes, discuss the scope first.
3. Open a focused PR targeting `develop`, with relevant tests and concise verification evidence. Note any limitations and disclose material AI assistance.

If you would like to collaborate on a task, describe the part you can contribute in the relevant issue. Agree on the scope with your collaborator, credit actual shared work using GitHub's [co-author guidance](https://docs.github.com/en/pull-requests/how-tos/commit-changes/creating-a-commit-with-multiple-authors), and keep reviews constructive. Use local or authorized demo data and do not access production accounts or credentials.

A complete independent demo backend is still a planned improvement; please focus on work you can reproduce without private services, or document the dependency.

## Contributors

Thank you to everyone who has contributed to this project! These are the external contributors with merged pull requests on the active `develop` branch.

<a href="https://github.com/nikexiaobai"><img src="https://avatars.githubusercontent.com/u/239170307?v=4&amp;s=80" width="56" height="56" alt="nikexiaobai" title="nikexiaobai" /></a> <a href="https://github.com/sidhantsingla0-gif"><img src="https://avatars.githubusercontent.com/u/228046178?v=4&amp;s=80" width="56" height="56" alt="sidhantsingla0-gif" title="sidhantsingla0-gif" /></a> <a href="https://github.com/Murtuza-Chawala"><img src="https://avatars.githubusercontent.com/u/53729366?v=4&amp;s=80" width="56" height="56" alt="Murtuza-Chawala" title="Murtuza-Chawala" /></a> <a href="https://github.com/ihprokinguni2042-crypto"><img src="https://avatars.githubusercontent.com/u/266506768?v=4&amp;s=80" width="56" height="56" alt="ihprokinguni2042-crypto" title="ihprokinguni2042-crypto" /></a> <a href="https://github.com/shi1720"><img src="https://avatars.githubusercontent.com/u/162955781?v=4&amp;s=80" width="56" height="56" alt="shi1720" title="shi1720" /></a>

[View merged pull requests](https://github.com/25mohit/OrangeType-Frontend/pulls?q=is%3Apr+is%3Amerged+base%3Adevelop) · [Open issues](https://github.com/25mohit/OrangeType-Frontend/issues) · [CONTRIBUTING.md](CONTRIBUTING.md).

## License

Original frontend software and documentation are licensed under [MIT](LICENSE). See [license scope](LICENSE-SCOPE.md) for branding, assets, third-party materials and backend exclusions.
