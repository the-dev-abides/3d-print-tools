import type { PayloadAction } from "@reduxjs/toolkit";
import { findProject } from "@/store/project";

import type { Project } from "@/store/project";

interface ProjectRenamedPayload {
  readonly name: string;
  readonly projectId: string;
}

// Gives a project its new name. All other data of the project stays.
export const projectRenamed = (
  projects: Project[],
  action: PayloadAction<ProjectRenamedPayload>,
): void => {
  const { name, projectId } = action.payload;
  const project = findProject(projects, projectId);

  if (project) {
    project.name = name;
  }
};
