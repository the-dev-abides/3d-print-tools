import type { Project } from "@/store/project";
import type { RootState } from "@/store/root-reducer";

// Gives all projects in the sequence in which the user added them.
const selectProjects = (state: RootState): readonly Project[] => state.projects;

// Gives the project with the given identifier, if there is one.
const selectProject = (
  state: RootState,
  projectId: string,
): Project | undefined =>
  state.projects.find((project) => project.id === projectId);

export { selectProject, selectProjects };
