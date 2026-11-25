# 02: Create and open a project

**What to build:** The user creates a project with a name, sees it in a sidebar, and opens it at its own page address. The projects stay after a reload. Read `../spec.md` for all decisions and `GLOSSARY.md` at the repo root for the terms.

This ticket makes the store, which is the one test seam. A factory function makes the store and takes the browser storage as a parameter. One module contains all the code that reads and writes storage.

**Blocked by:** 01

**Status:** ready-for-agent

- [ ] With no projects, the app shows one screen with a "New project" button.
- [ ] The user creates a project with a name. A name that is empty is refused.
- [ ] A new project has a default wall thickness of 2, a default clearance of 0.3, 2 decimal places, and no constraints.
- [ ] The sidebar lists all projects and has the "New project" button.
- [ ] Each project has the address `/projects/<project id>/enclosure`. The browser back button works.
- [ ] An open project shows its name and an empty enclosure calculator screen.
- [ ] An address for a project that does not exist shows a "not found" message with a link to the project list.
- [ ] The app saves the projects to localStorage after each change, with a schema version number.
- [ ] The projects are there after a reload.
- [ ] If the saved data is not valid, the app starts with no projects and keeps the bad text under a separate storage key.
- [ ] Sociable tests through the store cover the create operation, the refusal of an empty name, the reload, and the saved data that is not valid.
- [ ] The tests follow the Testing Decisions of the spec: no mocks of app modules, and an in-memory object in place of localStorage.
- [ ] The lint check, the test run, and the build pass.
