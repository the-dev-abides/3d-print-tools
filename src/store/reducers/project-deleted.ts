import type { PayloadAction } from "@reduxjs/toolkit";
import type { Project } from "@/store/project";

/*
 * Removes the project with the given identifier and all its constraints.
 * The other projects stay in their sequence.
 */
export const projectDeleted = (
  projects: Project[],
  action: PayloadAction<string>,
): Project[] => projects.filter((project) => project.id !== action.payload);
