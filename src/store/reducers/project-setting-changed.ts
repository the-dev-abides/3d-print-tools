import type { PayloadAction } from "@reduxjs/toolkit";
import { findProject } from "@/store/project";

import type { Project } from "@/store/project";

// The name of one project setting.
type ProjectSettingName =
  "decimalPlaces" | "defaultClearance" | "defaultWallThickness";

interface ProjectSettingChangedPayload {
  readonly projectId: string;
  readonly setting: ProjectSettingName;
  readonly value: number;
}

// Gives one setting of one project a new value.
const projectSettingChanged = (
  projects: Project[],
  action: PayloadAction<ProjectSettingChangedPayload>,
): void => {
  const { projectId, setting, value } = action.payload;
  const changedProject = findProject(projects, projectId);

  if (changedProject) {
    changedProject[setting] = value;
  }
};

export type { ProjectSettingName };

export { projectSettingChanged };
