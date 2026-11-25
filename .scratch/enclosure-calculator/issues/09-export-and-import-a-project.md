# 09: Export and import a project

**What to build:** The user exports a project to a JSON file as a backup, and imports a project from such a file. Read `../spec.md` for all decisions and `GLOSSARY.md` at the repo root for the terms.

**Blocked by:** 03

**Status:** resolved

- [x] The user can export the open project. The browser downloads one JSON file with the project name in the file name.
- [x] The file contains the project settings, all constraints with their overrides, and a schema version number.
- [x] The sidebar has an import control that accepts a JSON file.
- [x] An import always adds a new project with a new identifier and "(imported)" added to the name. It never replaces a project.
- [x] The imported project has the same settings, constraints, and results as the exported project.
- [x] After an import, the app opens the imported project.
- [x] A file that is not valid gives a clear error message and changes no data. This includes text that is not JSON, missing fields, values that are not permitted, and a schema version that the app does not know.
- [x] If ticket 07 is complete, an import is one undo step.
- [x] The imported project is there after a reload.
- [x] Sociable tests through the store give the exported text to the import operation and compare the two projects. The tests also cover the refusal of each type of file that is not valid. The tests do not examine the format of the text.
- [x] The lint check, the test run, and the build pass.
