import { createSelector } from "@reduxjs/toolkit";

import { formatTypedLength } from "@/store/calculation/format-length";
import { selectProject } from "@/store/selectors/projects";

/*
 * The settings of one project as text.
 * Each text has all the digits that the user typed.
 */
interface ProjectSettings {
  readonly decimalPlaces: string;
  readonly defaultClearance: string;
  readonly defaultWallThickness: string;
}

/*
 * Gives the settings of a project as text.
 * A project that does not exist gives no settings.
 */
const selectProjectSettings = createSelector(
  [selectProject],
  (project): ProjectSettings | undefined =>
    project && {
      decimalPlaces: String(project.decimalPlaces),
      defaultClearance: formatTypedLength(project.defaultClearance),
      defaultWallThickness: formatTypedLength(project.defaultWallThickness),
    },
);

export type { ProjectSettings };

export { selectProjectSettings };
