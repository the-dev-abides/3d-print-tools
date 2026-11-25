# 04: Change the project settings and set overrides

**What to build:** The user changes the default wall thickness, the default clearance, and the decimal places of a project. The user sets an override for the wall thickness or the clearance on one constraint. Read `../spec.md` for all decisions and `GLOSSARY.md` at the repo root for the terms.

**Blocked by:** 03

**Status:** ready-for-agent

- [ ] The project screen shows fields for the default wall thickness, the default clearance, and the decimal places, above the constraints table.
- [ ] A change to a project setting applies when the user presses Enter or leaves the field.
- [ ] The default wall thickness and the default clearance must be 0 or more. The decimal places must be a whole number from 0 to 4.
- [ ] A setting that is not permitted shows an error and is not applied.
- [ ] The constraint dialog has a wall thickness override field and a clearance override field. Each must be empty or 0 or more.
- [ ] An empty override field shows the project default in grey.
- [ ] A constraint with an override uses the override in its inner size and its outer size.
- [ ] A constraint without an override follows a new project default immediately.
- [ ] A constraint with an override does not change when the project default changes.
- [ ] An override that is not set is stored as "no value", not as a copy of the default.
- [ ] The table shows the effective wall thickness and the effective clearance of each constraint. An override is visibly different from a default.
- [ ] A change to the decimal places changes all shown results of the project. The values that the user typed do not change.
- [ ] Sociable tests through the store cover the override logic, a default change, each decimal places value, and the refusal of values that are not permitted.
- [ ] The lint check, the test run, and the build pass.
