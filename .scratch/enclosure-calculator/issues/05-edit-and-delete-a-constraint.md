# 05: Edit and delete a constraint

**What to build:** The user opens a constraint from the table in the dialog, changes it, or deletes it. Read `../spec.md` for all decisions and `GLOSSARY.md` at the repo root for the terms.

Use the same dialog component as the add dialog. If ticket 04 is complete, the edit dialog includes the override fields. To clear an override, the user empties the field.

**Blocked by:** 03

**Status:** ready-for-agent

- [ ] Each line of the table has an Edit button that opens the constraint in the dialog.
- [ ] The edit dialog shows the current values and the two results in large text.
- [ ] Save applies the changes and closes the dialog. Enter in a field does a Save.
- [ ] Cancel discards the changes. The constraint does not change before a Save.
- [ ] The same value limits apply as in the add dialog.
- [ ] Delete removes the constraint and closes the dialog.
- [ ] The edit dialog has no "Save and add another" button.
- [ ] A changed constraint keeps its position in the table.
- [ ] The changes are there after a reload.
- [ ] Sociable tests through the store cover the edit, the delete, and the refusal of values that are not permitted.
- [ ] The lint check, the test run, and the build pass.
