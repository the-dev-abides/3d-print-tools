# 06: Copy a result and select a line

**What to build:** The user copies an inner size or an outer size for FreeCAD, and selects a line in the table so that the correct line is easy to read. Read `../spec.md` for all decisions and `GLOSSARY.md` at the repo root for the terms.

**Blocked by:** 03

**Status:** ready-for-agent

- [ ] Each inner size and each outer size in the table has a copy button.
- [ ] The dialog has a copy button adjacent to each of the two large results.
- [ ] The copied text is the number only, without "mm". It is the same text as the shown number.
- [ ] The app shows a short confirmation after a copy.
- [ ] A click on a line selects it and gives it a strong highlight.
- [ ] A click on a different line moves the selection. One line only is selected.
- [ ] A click on the selected line removes the selection.
- [ ] The line below the pointer has a weak highlight. The two highlights are visibly different in the light theme and in the dark theme.
- [ ] The copy buttons and the Edit button do not change the selection.
- [ ] The selection is not saved. A reload removes it.
- [ ] The selection and the copy buttons work with the keyboard and have accessible names.
- [ ] A sociable test through the store confirms that the text for a copy is equal to the shown result. The selection is view state and has no store test.
- [ ] The lint check, the test run, and the build pass.
