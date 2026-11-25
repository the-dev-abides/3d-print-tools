# Spec: the app shell and the enclosure calculator

Status: ready-for-agent

## Problem Statement

The user designs enclosures for 3D printing in FreeCAD. Each enclosure needs many dimension constraints. For each one, the user must add the clearance and the wall thickness to the size of the enclosed part. The user does this arithmetic manually or in a spreadsheet. A spreadsheet has no projects, no defaults, and no protection against a number copied from the incorrect line.

## Solution

A web app that runs in the browser with no server. The app holds calculators for 3D printing. The first calculator is the enclosure calculator.

The user creates a project for each design. A project has a default wall thickness, a default clearance, and a decimal places setting. The user adds constraints to the project. For each constraint, the app calculates the inner size and the outer size. The user copies each value into FreeCAD. The app saves all data in the browser, and the user can undo each change.

All lengths are in millimeters. `GLOSSARY.md` defines the domain terms that this spec uses.

## User Stories

### Projects

1. As a maker, I want to create a project with a name, so that each design has its own set of constraints.
2. As a maker, I want a new project to start with a default wall thickness of 2, a default clearance of 0.3, and 2 decimal places, so that I can start without setup.
3. As a maker, I want a screen with a "New project" button when there are no projects, so that the first step is clear.
4. As a maker, I want a sidebar that lists all projects, so that I can go from one project to a different one.
5. As a maker, I want each project to have its own page address, so that I can bookmark a project and use the browser back button.
6. As a maker, I want an open project to show the enclosure calculator immediately, so that I do not go through a menu with one item.
7. As a maker, I want to rename a project, so that the name stays correct when the design changes.
8. As a maker, I want to duplicate a project, so that I can start a new design from a similar design.
9. As a maker, I want to delete a project, so that the sidebar shows only current designs.
10. As a maker, I want a message with an Undo button after a project delete, so that I can get the project back without a confirm dialog before each delete.
11. As a maker, I want to change the default wall thickness of a project, so that all constraints without an override get the new value.
12. As a maker, I want to change the default clearance of a project, so that all constraints without an override get the new value.
13. As a maker, I want to set the decimal places of a project from 0 to 4, so that the results agree with the accuracy that I use in FreeCAD.
14. As a maker, I want an error on a project setting that is not permitted, so that I do not get incorrect results.

### Constraints

15. As a maker, I want a table with one line for each constraint, so that I see all dimensions of the design together.
16. As a maker, I want the table to show the label, the part size, the wall count, the wall thickness, the clearance, the inner size, and the outer size, so that I can examine each calculation.
17. As a maker, I want the table to be read-only, so that I cannot change a number by accident.
18. As a maker, I want an Add button that opens a small dialog, so that I can enter a new constraint in one place.
19. As a maker, I want a new constraint to start with a wall count of 2, so that the usual case needs no change.
20. As a maker, I want to set the wall count to 1 with a two-position switch, so that I can calculate a bump-out where a different constraint already includes one wall.
21. As a maker, I want the label to be mandatory, so that each line in the table has a name.
22. As a maker, I want two constraints to be able to have the same label, so that the app does not stop my work.
23. As a maker, I want to type a wall thickness override on a constraint, so that one dimension can have a different wall.
24. As a maker, I want to type a clearance override on a constraint, so that one dimension can have a different fit.
25. As a maker, I want an empty override field to show the project default in grey, so that I know which value applies.
26. As a maker, I want to clear an override, so that the constraint follows the project default again.
27. As a maker, I want the dialog to show the inner size and the outer size in large text while I type, so that I see the result before I save.
28. As a maker, I want a Save button and a Cancel button in the dialog, so that a change applies only when I accept it.
29. As a maker, I want Enter in a dialog field to save, so that I can work from the keyboard.
30. As a maker, I want a "Save and add another" button in the add dialog, so that I can enter length, width, and height quickly.
31. As a maker, I want an Edit button on each line that opens the constraint in the dialog, so that I can change it or view it alone.
32. As a maker, I want a Delete button in the edit dialog, so that I can remove a constraint.
33. As a maker, I want an error on a part size that is not more than 0, so that I do not save a constraint that is not possible.
34. As a maker, I want an error on a clearance or a wall thickness that is less than 0, so that I do not save a constraint that is not possible.

### Transfer of values to FreeCAD

35. As a maker, I want a copy button adjacent to each inner size and each outer size in the table, so that I can paste the number into FreeCAD.
36. As a maker, I want the same copy buttons in the dialog, so that I can copy from a view that shows one constraint only.
37. As a maker, I want the copied text to be the number only, without "mm", so that FreeCAD accepts it.
38. As a maker, I want the copied number to have the decimal places of the project, so that the copied value is the shown value.
39. As a maker, I want a click on a line to select it with a strong highlight, so that I do not read a number from the incorrect line.
40. As a maker, I want a click on a different line to move the selection, so that one line only is selected.
41. As a maker, I want a click on the selected line to remove the selection, so that I can clear the highlight.
42. As a maker, I want a weak highlight on the line below the pointer, so that I can follow a line across the table.
43. As a maker, I want the copy buttons and the Edit button to leave the selection unchanged, so that the highlight stays while I work.

### Save, undo, and backup

44. As a maker, I want each change saved immediately in the browser, so that I do not lose work and I need no save button.
45. As a maker, I want my projects to be there after a reload, so that I can continue later.
46. As a maker, I want an Undo button and a Redo button in the header, so that I can reverse an incorrect change.
47. As a maker, I want Ctrl+Z and Ctrl+Shift+Z to undo and redo, so that I can use the usual keys.
48. As a maker, I want Ctrl+Z in a text field to do the usual text undo, so that typing behaves as in other apps.
49. As a maker, I want one undo step for each completed change, so that one undo reverses one decision and not one key press.
50. As a maker, I want undo to restore a deleted project or a deleted constraint, so that a delete is safe.
51. As a maker, I want to export a project to a JSON file, so that I have a backup outside the browser.
52. As a maker, I want to import a project from a JSON file, so that I can restore a backup or move a project to a different browser.
53. As a maker, I want an import to always add a new project with "(imported)" in the name, so that an import never replaces data.
54. As a maker, I want a clear error when an import file is not a valid project, so that bad data does not enter the app.

### Appearance

55. As a maker, I want the app to follow the light or dark setting of my operating system, so that it agrees with my other apps.

### Code quality

56. As the developer, I want every available lint rule on, so that the code has one strict standard.
57. As the developer, I want a written reason next to each rule that is off, so that each exception can be examined.
58. As the developer, I want a lint warning to fail the check, so that warnings do not collect.
59. As the developer, I want automated tests for the calculation, the override logic, undo, and storage, so that a change cannot silently break a result.

## Implementation Decisions

### Tools

- React with TypeScript in strict mode. The TypeScript check that flags unsafe array index access is on.
- Vite is the build tool. pnpm is the package manager.
- shadcn/ui supplies the UI components. Tailwind CSS supplies the styles. No paid UI product is used.
- React Router maps page addresses to screens.
- Redux Toolkit holds the app state. `redux-undo` supplies the undo history.
- Every package is at its latest stable version at the time of the build. Look up each version. Do not copy a version from an example or from memory. If an older version is necessary, write the reason in a comment next to it and tell the user.
- The build output is a static site with no server. The user runs it locally. Cloudflare Pages is a possible host later, so the app must not depend on a server.

### Data model

- A project has an identifier, a name, a default wall thickness, a default clearance, a decimal places setting, and an ordered list of constraints.
- A constraint has an identifier, a label, a part size, a wall count, an optional wall thickness override, and an optional clearance override.
- The constraints belong to the project. The project settings belong to the project and not to the enclosure calculator, because later calculators will use the same project.
- An override that is not set is stored as "no value". It is not stored as a copy of the default.
- The app stores the values that the user typed. It does not store rounded values or calculated values.
- The constraints stay in the sequence in which the user added them.

### Calculation

- The effective clearance of a constraint is its override if set, or else the project default. The same rule applies to the wall thickness.
- inner size = part size + wall count × effective clearance.
- outer size = inner size + wall count × effective wall thickness.
- Example: a part size of 50, a clearance of 0.3, a wall thickness of 2, and a wall count of 2 give an inner size of 50.6 and an outer size of 54.6. With a wall count of 1, the results are 50.3 and 52.3.
- The results are rounded to the decimal places of the project. Zeros at the end are removed. The rounding must not show binary arithmetic errors, for example 50.599999.
- The shown number and the copied number are the same text.

### Permitted values

- Part size: a number more than 0.
- Clearance and wall thickness, as default or as override: a number that is 0 or more.
- Wall count: 1 or 2 only.
- Decimal places: a whole number from 0 to 4.
- Label and project name: not empty after spaces at the ends are removed.
- The dialog cannot save a constraint that is not permitted. A project setting that is not permitted shows an error and is not applied.

### State and undo

- One Redux store holds all projects. A factory function makes the store and takes the browser storage as a parameter.
- The store exposes actions for each operation and selectors for the derived data. The selectors supply the effective values, the inner size, and the outer size of each constraint as formatted text.
- One undo history applies to all projects. The history is not saved. It is empty after a reload.
- One undo step is one of these: a dialog Save, one completed change to a project setting, a project create, a rename, a duplicate, a delete, an import, or a constraint delete.
- A change to a project setting is complete when the user presses Enter or leaves the field.
- The line selection, the open dialog, and the text in a dialog before Save are view state. They are not in the saved data and not in the undo history.

### Storage

- The app saves the current projects to localStorage after each change. localStorage is the key-value storage of the browser.
- One module contains all the code that reads and writes storage, so a later change to IndexedDB is small.
- The saved data has a schema version number.
- The app validates the saved data when it starts. If the data is not valid, the app starts with no projects and keeps the bad text under a separate storage key, so the data is not lost.

### Export and import

- Export writes one project to one JSON file. The file has the schema version number.
- Import validates the file. A file that is not valid gives an error message and changes no data.
- Import always makes a new project with a new identifier and with "(imported)" added to the name.
- Duplicate makes a new project with a new identifier and with "(copy)" added to the name.

### Screens

- The address of a project is `/projects/<project id>/enclosure`. The start address shows the first-start screen or goes to a project.
- An address for a project that does not exist shows a "not found" message with a link to the project list.
- The header has the Undo button and the Redo button. Each button is disabled when its history is empty.
- The sidebar lists the projects and has the "New project" button and the import control.
- The project screen shows the project settings as fields above the constraints table.
- The table is read-only. Each line has copy buttons for the two results and an Edit button.
- One dialog component does the add and the edit of a constraint. The edit dialog has Save, Cancel, and Delete. The add dialog has Save, "Save and add another", and Cancel.
- The dialog shows the two results in large text with copy buttons. The results update while the user types. If the fields are not valid, the dialog shows no result.
- The colour theme follows the operating system. The app has no theme switch.
- There is no calculator menu while there is one calculator.

### Lint and format

- Turn on the `all` rule set of ESLint core and of each plugin: typescript-eslint, React, React hooks, accessibility, and import sequence.
- Turn a rule off only for one of these three causes: it contradicts a different rule, it contradicts Prettier, or it is incompatible with a chosen framework.
- Write the reason next to each rule that is off.
- Before the lint configuration is written, research which rules in the `all` sets conflict with React, Redux Toolkit, React Router, shadcn/ui, and Vite.
- The rule that bans `any` stays on.
- A lint warning fails the check.
- A rule can be disabled in a file only with a written reason on the same line.
- Prettier formats the code.
- The components that shadcn/ui generates must pass the same rules. Change the generated code if necessary.

## Testing Decisions

- The tests examine behaviour and not implementation. Each test states something that the user can do and the result that the user gets. A refactor that keeps the behaviour must not break a test.
- The tests are sociable unit tests. A sociable unit test runs the unit together with its real collaborators. The real reducers, the real undo library, the real validation, and the real storage module all run in each test.
- The only substitute is at the browser boundary: an in-memory object replaces localStorage. No test uses a mock, a stub, or a spy for a module of this app.
- There is one test seam: the store. A test makes a store with the factory function and gives it the in-memory storage object. The test does operations through the public actions. Then it reads the results through the public selectors.
- A test does not examine the shape of the state, the names of the actions, the number of calls to a function, or the format of the stored text.
- A test for saved data makes a second store from the same storage object and reads the projects from the second store. This is the same as a page reload.
- A test for export and import gives the exported text to the import operation. It does not examine the text.
- The name of each test uses the glossary terms and describes the behaviour, for example "a constraint without an override follows a new project default".
- The formulas, the rounding, and the validation have no separate tests of their internal functions. The tests reach them through the store.
- The tests through this seam cover:
  - the inner size and the outer size for a wall count of 1 and of 2,
  - the override logic, including a default change that reaches only the constraints without an override,
  - the rounding and the removal of zeros for each decimal places value,
  - the refusal of values that are not permitted,
  - each project operation and each constraint operation,
  - undo and redo, including the restore of a deleted project,
  - the save after each change and the load at start,
  - the behaviour with saved data that is not valid,
  - export followed by import, and the refusal of a file that is not valid.
- Vitest is the test tool.
- No tests cover the layout or the visual appearance.
- The repo has no code, so there is no prior art for tests. These tests set the pattern.

## Out of Scope

- A second calculator and a calculator menu.
- A server, user accounts, and data sync between browsers.
- IndexedDB.
- A saved undo history.
- A change to the sequence of the constraints.
- Units other than millimeters.
- A wall count other than 1 or 2, and a separate clearance count.
- Groups of constraints, for example one box with length, width, and height.
- A theme switch in the app.
- Deployment to Cloudflare Pages.
- A direct connection to FreeCAD.
- Tests of the layout.

## Further Notes

- The defaults of 2 mm and 0.3 mm are sensible for a printer with a 0.4 mm nozzle. The user has a Creality K2 Pro. The user must print one test pocket to confirm the clearance.
- When the second calculator is known, examine again which data belongs to the project and which belongs to a calculator.
