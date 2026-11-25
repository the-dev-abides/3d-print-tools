import { projectsSlice } from "@/store/projects-slice";
import { selectProject } from "@/store/selectors/projects";

import type { AppThunk } from "@/store/store";

// The result of the delete operation.
export interface DeleteProjectResult {
  readonly deleted: boolean;
}

/*
 * Removes a project and all its constraints.
 * An undo restores the project.
 * The operation refuses a project that does not exist. Then the store does
 * not change.
 */
export const deleteProject =
  (projectId: string): AppThunk<DeleteProjectResult> =>
  (dispatch, getState) => {
    if (!selectProject(getState(), projectId)) {
      return { deleted: false };
    }

    dispatch(projectsSlice.actions.projectDeleted(projectId));

    return { deleted: true };
  };
