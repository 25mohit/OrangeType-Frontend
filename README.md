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

See [CONTRIBUTING.md](CONTRIBUTING.md) for branch and review guidance. This public repository is being prepared for contributions. The maintainer must verify independent setup before broad recruitment.

## License

Original frontend software and documentation are licensed under [MIT](LICENSE). See [license scope](LICENSE-SCOPE.md) for branding, assets, third-party materials and backend exclusions.
