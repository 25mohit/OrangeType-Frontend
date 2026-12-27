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

## License

Original frontend software and documentation are licensed under [MIT](LICENSE). See [license scope](LICENSE-SCOPE.md) for branding, assets, third-party materials and backend exclusions.
