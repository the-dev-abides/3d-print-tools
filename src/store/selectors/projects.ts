import { findProject } from "@/store/project";

import type { Project } from "@/store/project";
import type { RootState } from "@/store/root-reducer";

// Gives all projects in the sequence in which the user added them.
const selectProjects = (state: RootState): readonly Project[] =>
  state.projects.present;

// Gives the project with the given identifier, if there is one.
const selectProject = (
  state: RootState,
  projectId: string,
): Project | undefined => findProject(state.projects.present, projectId);

export { selectProject, selectProjects };
