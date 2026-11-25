# 07: Undo and redo

**What to build:** The user reverses a change with Undo and applies it again with Redo. Read `../spec.md` for all decisions and `GLOSSARY.md` at the repo root for the terms.

Use `redux-undo` for the history. One history applies to all projects. Each operation that exists when this ticket starts must be one undo step. Later tickets add their own operations as undo steps.

**Blocked by:** 03

**Status:** ready-for-agent

- [ ] The header has an Undo button and a Redo button. Each button is disabled when its history is empty.
- [ ] Ctrl+Z does an undo. Ctrl+Shift+Z does a redo.
- [ ] While the cursor is in a text field, Ctrl+Z does the usual text undo of the browser and not the app undo.
- [ ] One undo step is one completed change: a dialog Save, one applied project setting, a project create, or a constraint delete.
- [ ] "Save and add another" is one undo step for each saved constraint.
- [ ] An undo restores a deleted constraint at its previous position.
- [ ] A new change after an undo clears the redo history.
- [ ] The app saves the data after each undo and each redo. A reload shows the data from after the undo.
- [ ] The history is not saved. After a reload, the two buttons are disabled.
- [ ] The line selection and the dialog state are not in the history.
- [ ] If an undo removes the open project, the app goes to the project list or the first-start screen.
- [ ] Sociable tests through the store cover undo and redo of each operation, the cleared redo history, and the empty history after a reload.
- [ ] The lint check, the test run, and the build pass.
