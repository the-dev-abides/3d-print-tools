import { stepUndone } from "@/store/project-history";
import { selectCanRestoreProject } from "@/store/selectors/history";

import type { AppThunk } from "@/store/store";

// The result of the restore operation.
export interface RestoreDeletedProjectResult {
  readonly restored: boolean;
}

/*
 * Restores a deleted project.
 * The operation reverses the delete in the undo history. Thus the delete
 * stays one undo step, and a redo deletes the project again.
 * The operation refuses a project if its delete is not the last change to
 * the projects. Then the store does not change. Thus the operation never
 * reverses a different change.
 */
export const restoreDeletedProject =
  (projectId: string): AppThunk<RestoreDeletedProjectResult> =>
  (dispatch, getState) => {
    if (!selectCanRestoreProject(getState(), projectId)) {
      return { restored: false };
    }

    dispatch(stepUndone());

    return { restored: true };
  };
