# 08: Rename, duplicate, and delete a project

**What to build:** The user renames a project, duplicates it, or deletes it. A delete has no confirm dialog, because the user can undo it. Read `../spec.md` for all decisions and `GLOSSARY.md` at the repo root for the terms.

**Blocked by:** 07

**Status:** ready-for-agent

- [ ] The user can rename a project. A name that is empty is refused.
- [ ] The user can duplicate a project. The new project has a new identifier, the same settings, the same constraints, and "(copy)" added to the name.
- [ ] A change to the duplicate does not change the original project.
- [ ] The user can delete a project. No confirm dialog appears.
- [ ] After a delete, the app shows a short message with an Undo button. The button restores the project with all its constraints.
- [ ] After a delete of the open project, the app goes to a different project or to the first-start screen.
- [ ] The rename, the duplicate, and the delete are each one undo step. The header Undo button and Ctrl+Z also reverse them.
- [ ] The results of the three operations are there after a reload.
- [ ] Sociable tests through the store cover the three operations, the independence of a duplicate, and the undo of a delete.
- [ ] The lint check, the test run, and the build pass.
