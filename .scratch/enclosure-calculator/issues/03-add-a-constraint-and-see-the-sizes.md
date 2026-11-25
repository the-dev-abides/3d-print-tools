# 03: Add a constraint and see the inner size and the outer size

**What to build:** In an open project, the user adds a constraint in a small dialog and sees it in a read-only table with its inner size and its outer size. Read `../spec.md` for all decisions and `GLOSSARY.md` at the repo root for the terms.

In this ticket, each constraint uses the default wall thickness and the default clearance of the project. The override fields come in ticket 04.

**Blocked by:** 02

**Status:** resolved

- [x] An Add button opens a dialog with a label field, a part size field, and a two-position wall count switch.
- [x] The wall count starts at 2 and can be 1 or 2 only.
- [x] The label is mandatory. Two constraints can have the same label.
- [x] The part size must be more than 0. A value that is not permitted shows an error, and Save does nothing.
- [x] The dialog shows the inner size and the outer size in large text. They update while the user types. With fields that are not valid, the dialog shows no result.
- [x] inner size = part size + wall count × clearance.
- [x] outer size = inner size + wall count × wall thickness.
- [x] A part size of 50 with the new-project defaults gives 50.6 and 54.6 for a wall count of 2, and 50.3 and 52.3 for a wall count of 1.
- [x] The results are rounded to the decimal places of the project. Zeros at the end are removed. No result shows a binary arithmetic error.
- [x] Save adds the constraint and closes the dialog. Enter in a field does a Save. Cancel discards the input.
- [x] "Save and add another" saves the constraint and shows an empty dialog.
- [x] The table has the columns label, part size, wall count, wall thickness, clearance, inner size, and outer size. The table is read-only.
- [x] The constraints stay in the sequence in which the user added them.
- [x] The constraints are there after a reload.
- [x] Sociable tests through the store cover the two formulas for each wall count, the rounding, the refusal of values that are not permitted, and the reload.
- [x] The lint check, the test run, and the build pass.
