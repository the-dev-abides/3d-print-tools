import type { Project } from "@/store/project";
import type { RootState } from "@/store/root-reducer";

// The number of steps in an empty history.
const noSteps = 0;

// Tells if the undo history has a change that an undo can reverse.
const selectCanUndo = (state: RootState): boolean =>
  state.projects.past.length > noSteps;

// Tells if the redo history has a change that a redo can apply again.
const selectCanRedo = (state: RootState): boolean =>
  state.projects.future.length > noSteps;

// The position of the projects before the last change, in the undo history.
const beforeLastChange = -1;

const hasProject = (
  projects: readonly Project[] | undefined,
  projectId: string,
): boolean => projects?.some((project) => project.id === projectId) ?? false;

/*
 * Tells if the last change to the projects was the delete of this project.
 * Then an undo restores the project and reverses no different change.
 * The last change was the delete if the project was there before the change
 * and is not there now. Only a delete removes a project in one change.
 */
const selectCanRestoreProject = (
  state: RootState,
  projectId: string,
): boolean =>
  !hasProject(state.projects.present, projectId) &&
  hasProject(state.projects.past.at(beforeLastChange), projectId);

export { selectCanRedo, selectCanRestoreProject, selectCanUndo };
