# 3D Print Tools

Calculators that give the dimensions for CAD drawings of 3D-printed parts.
The app runs in the browser. It has no server.

`GLOSSARY.md` defines the domain terms.

## Necessary tools

- Node.js 26 or later
- pnpm 12 or later

## Commands

Install the packages before you use the other commands:

```sh
pnpm install
```

| Command             | Result                                                         |
| ------------------- | -------------------------------------------------------------- |
| `pnpm dev`          | Starts the development server. The terminal shows the address. |
| `pnpm lint`         | Does the lint check. An error or a warning fails the check.    |
| `pnpm format:check` | Does the format check. The command changes no files.           |
| `pnpm format`       | Formats all files with Prettier.                               |
| `pnpm test`         | Runs the tests one time with Vitest.                           |
| `pnpm build`        | Does the type check. Then it writes the static site to `dist`. |
| `pnpm preview`      | Serves the built site from `dist`.                             |

## Lint rules

`eslint.config.ts` turns on each available rule.
A comment above each rule that is off gives the reason.
To disable a rule in a file, write the reason in the same comment:

```ts
// eslint-disable-next-line no-console -- The reason goes here.
```

## Store

`src/store` contains the state of the app. The store is the one test seam.

| Path            | Contents                                                |
| --------------- | ------------------------------------------------------- |
| `store.ts`      | The function that makes the store.                      |
| `operations`    | One file for each operation that changes the state.     |
| `selectors`     | The functions that read the state.                      |
| `reducers`      | One file for each reducer of the projects.              |
| `storage.ts`    | All the code that reads and writes the browser storage. |
| `project.ts`    | The schema of a project and the permitted values.       |
| `constraint.ts` | The schema of a constraint and the permitted values.    |

A component changes the state only with an operation.
A component reads the state only with a selector.
A test makes a store with the in-memory storage object from `src/test-support`.

## Package versions

Each package is at its latest stable version.
`pnpm-workspace.yaml` lists each exception with its reason.

## Theme

The page follows the light or dark setting of the operating system.
The app has no theme switch.
