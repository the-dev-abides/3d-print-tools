# 01: Set up the app with the strict lint rules

**What to build:** An empty app that a developer can run, lint, test, and build. The page shows the app name and follows the light or dark setting of the operating system. The lint setup is the strict setup from the spec. Read `../spec.md` for all decisions.

Before you write the lint configuration, research which rules in the `all` rule sets conflict with React, Redux Toolkit, React Router, shadcn/ui, Vite, and Prettier. Record the result as the written reasons in the lint configuration.

Use the latest stable version of each package. Look up each version. Do not copy a version from an example or from memory.

**Blocked by:** None (can start immediately)

**Status:** resolved

- [x] The app uses React, TypeScript, Vite, pnpm, Tailwind CSS, and shadcn/ui.
- [x] TypeScript is in strict mode, and the check that flags unsafe array index access is on.
- [x] The `all` rule set is on for ESLint core, typescript-eslint, React, React hooks, accessibility, and import sequence.
- [x] A rule is off only if it contradicts a different rule, contradicts Prettier, or is incompatible with a chosen framework.
- [x] Each rule that is off has a written reason next to it.
- [x] The rule that bans `any` is on.
- [x] A lint warning fails the lint check.
- [x] A rule cannot be disabled in a file without a written reason.
- [x] Prettier formats the code, and a format check command exists.
- [x] Vitest runs, and one sociable test of real behaviour passes.
- [x] One command each exists for the development server, the lint check, the test run, and the build. All of them pass.
- [x] The page follows the light or dark setting of the operating system. The app has no theme switch.
- [x] Each package is at its latest stable version. Each exception has a reason in a comment, and the user is told.
- [x] A README tells a developer how to run each command.
