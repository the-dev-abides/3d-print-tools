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

| Path                       | Contents                                                          |
| -------------------------- | ----------------------------------------------------------------- |
| `store.ts`                 | The function that makes the store.                                |
| `operations`               | One file for each operation that changes the state.               |
| `selectors`                | The functions that read the state.                                |
| `reducers`                 | One file for each reducer of the projects.                        |
| `calculation`              | The formulas for the sizes and the format of a length.            |
| `storage.ts`               | All the code that reads and writes the browser storage.           |
| `project-history.ts`       | The undo history of the projects.                                 |
| `project.ts`               | The schema of a project and the permitted values.                 |
| `constraint.ts`            | The schema of a constraint and the permitted values.              |
| `constraint-draft.ts`      | The input of the constraint dialog and the check of the input.    |
| `draft-from-constraint.ts` | The function that makes a constraint draft from a constraint.     |
| `project-copy.ts`          | The function that makes a new project from the data of a project. |
| `project-file.ts`          | The format of a project file and the check of its text.           |
| `json-text.ts`             | The change of JSON text into a value.                             |
| `typed-number.ts`          | The change of typed text into a number.                           |

A component changes the state only with an operation.
A component reads the state only with a selector.

A constraint draft is the input of the constraint dialog before a Save.
It holds each length as the text that the user typed.
The add operation takes a constraint draft and refuses one that is not permitted.
The edit operation takes the same draft and applies the same check.
An override field of a constraint draft with no text or with empty text gives a constraint with no override.
The constraint then has no override property. It does not have a copy of the default.

`typed-number.ts` has the one schema for a number that the user types.
It accepts only a plain decimal number, for example "50", "0.3", or ".5".
It refuses a sign, an exponent such as "1e0", and a different notation such as "0x2".
The project settings and the constraint draft use this schema.

The operation `changeProjectSetting` changes one project setting to the text that the user typed.
It refuses a value that is not permitted, and then the store does not change.
The store also does not change if the setting already has the value.

The operations for a constraint:

| Operation          | Result                                                        |
| ------------------ | ------------------------------------------------------------- |
| `addConstraint`    | Adds a constraint after the other constraints of the project. |
| `editConstraint`   | Replaces the data of a constraint. The position stays.        |
| `deleteConstraint` | Removes a constraint.                                         |

The operations for a project:

| Operation               | Result                                                                   |
| ----------------------- | ------------------------------------------------------------------------ |
| `createProject`         | Adds a project with the default settings after the other projects.       |
| `renameProject`         | Gives a project a new name. A name that is empty is refused.             |
| `duplicateProject`      | Adds a copy of a project directly after the original project.            |
| `deleteProject`         | Removes a project and all its constraints. An undo restores the project. |
| `restoreDeletedProject` | Restores a project if its delete is the last change to the projects.     |

A duplicate has a new identifier and "(copy)" added to the name.
Each constraint of a duplicate has a new identifier.
`copyProject` in `project-copy.ts` makes the new project for a duplicate and for an import.
It gives the new identifiers and copies all other fields of the project and of each constraint.
A new field needs no code there.

The Undo button in the message after a project delete uses `restoreDeletedProject`.
The operation reverses the delete in the undo history, so the delete stays one undo step.
It refuses a project if its delete is not the last change, for example after Ctrl+Z.
Thus the button never reverses a different change.
The selector `selectCanRestoreProject` tells if the restore is possible.

`ProjectActions` in `src/components` has the buttons for the project operations.
The project screen goes to the start address when the open project is deleted.

The edit dialog starts with the draft from `selectConstraintDraft`.
`draftFromConstraint` is the one function that makes this draft.
Add each new field of the draft there.

The selectors supply each length as formatted text:

| Selector                | Result                                                                                         |
| ----------------------- | ---------------------------------------------------------------------------------------------- |
| `selectConstraintLines` | One line of the constraints table for each constraint.                                         |
| `selectProjectSettings` | The default wall thickness, the default clearance, and the decimal places of a project.        |
| `selectDraftSizes`      | The inner size and the outer size of a constraint draft, or the fields that are not permitted. |
| `selectConstraintDraft` | The constraint draft with the current values of one constraint.                                |

A line of the constraints table has the effective wall thickness and the effective clearance.
The flags `hasWallThicknessOverride` and `hasClearanceOverride` are true if the value is an override.

Only the code in `calculation` calculates or rounds a length.

A project file is the JSON text of one exported project.
It has a schema version number, the project settings, and the constraints with their overrides.
It has no identifiers.
The selector `selectProjectFile` gives the file name and the text of the project file of a project.
The operation `importProject` takes the text of a project file.
It always adds a new project with new identifiers and with "(imported)" after the name.
It refuses text that is not a valid project file, and its result gives the cause.
The components do the file download and the file read.
Only the code in `project-file.ts` knows the format of a project file.

`selectors/copy-text.ts` gives the text that a copy button copies.
The text is the shown number without a unit.
Each copy button gets its text from this module.

One undo history applies to all projects. `redux-undo` supplies it.
Each operation that changes the projects is one undo step.
A new operation needs no code for the history.
An operation that the store refuses is not an undo step.
The history is not saved. It is empty after a reload.

| Operation or selector | Result                                         |
| --------------------- | ---------------------------------------------- |
| `undo`                | Reverses the last change to the projects.      |
| `redo`                | Applies again the last change that was undone. |
| `selectCanUndo`       | Tells if an undo is possible.                  |
| `selectCanRedo`       | Tells if a redo is possible.                   |

A test makes a store with the in-memory storage object from `src/test-support`.
`createStoreWithConstraints` in `src/test-support` makes a store with one project and its constraints.

## Line selection

The user selects one line of the constraints table with a click on the line.
`src/components/use-line-selection.ts` holds the selection as view state.
The selection is not in the store and it is not saved.

The button with the label of the constraint covers the full line.
Thus the selection also operates with the keyboard.
`src/components/constraints-table-line.tsx` puts each other button, link, and input of the line above that button.
A click on one of those controls does not change the selection.

## Messages

`showMessage` in `src/lib/show-message.ts` shows a short message for some seconds.
A message can have one button, for example an Undo button.
`src/components/message-area.tsx` is the area that shows the messages.
`copyText` in `src/lib/copy-text.ts` copies a text and then shows a confirmation.

## Package versions

Each package is at its latest stable version.
`pnpm-workspace.yaml` lists each exception with its reason.

## Theme

The page follows the light or dark setting of the operating system.
The app has no theme switch.
