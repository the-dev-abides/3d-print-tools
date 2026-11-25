import type { PayloadAction } from "@reduxjs/toolkit";
import type { Project } from "@/store/project";

// Adds a new project after the projects that the store already has.
export const projectCreated = (
  projects: Project[],
  action: PayloadAction<Project>,
): void => {
  projects.push(action.payload);
};
