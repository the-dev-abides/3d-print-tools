import { projectsSlice } from "@/store/projects-slice";
import { selectConstraint } from "@/store/selectors/constraint";

import type { AppThunk } from "@/store/store";

// The result of the delete operation.
export interface DeleteConstraintResult {
  readonly deleted: boolean;
}

/*
 * Removes a constraint from a project.
 * The operation refuses a constraint that does not exist. Then the store
 * does not change.
 */
export const deleteConstraint =
  (projectId: string, constraintId: string): AppThunk<DeleteConstraintResult> =>
  (dispatch, getState) => {
    if (!selectConstraint(getState(), projectId, constraintId)) {
      return { deleted: false };
    }

    dispatch(
      projectsSlice.actions.constraintDeleted({ constraintId, projectId }),
    );

    return { deleted: true };
  };
