import type { PayloadAction } from "@reduxjs/toolkit";
import { findProject } from "@/store/project";

import type { Project } from "@/store/project";

interface ProjectDuplicatedPayload {
  // The new project. It has its own identifier.
  readonly duplicate: Project;
  // The identifier of the project that the duplicate is a copy of.
  readonly originalId: string;
}

const nextPosition = 1;
const noRemovedProjects = 0;

// Adds the duplicate of a project directly after the original project.
export const projectDuplicated = (
  projects: Project[],
  action: PayloadAction<ProjectDuplicatedPayload>,
): void => {
  const { duplicate, originalId } = action.payload;
  const original = findProject(projects, originalId);

  if (original) {
    projects.splice(
      projects.indexOf(original) + nextPosition,
      noRemovedProjects,
      duplicate,
    );
  }
};
