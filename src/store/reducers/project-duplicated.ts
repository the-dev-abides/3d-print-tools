import type { PayloadAction } from "@reduxjs/toolkit";
import type { Project } from "@/store/project";

interface ProjectDuplicatedPayload {
  // The new project. It has its own identifier.
  readonly duplicate: Project;
  // The identifier of the project that the duplicate is a copy of.
  readonly originalId: string;
}

const notFound = -1;
const nextPosition = 1;
const noRemovedProjects = 0;

// Adds the duplicate of a project directly after the original project.
export const projectDuplicated = (
  projects: Project[],
  action: PayloadAction<ProjectDuplicatedPayload>,
): void => {
  const { duplicate, originalId } = action.payload;
  const index = projects.findIndex((project) => project.id === originalId);

  if (index !== notFound) {
    projects.splice(index + nextPosition, noRemovedProjects, duplicate);
  }
};
