import { copyProject } from "@/store/project-copy";
import { projectsSlice } from "@/store/projects-slice";
import { selectProject } from "@/store/selectors/projects";

import type { AppThunk } from "@/store/store";

// The result of the duplicate operation.
export type DuplicateProjectResult =
  | { readonly duplicated: false }
  | { readonly duplicated: true; readonly projectId: string };

/*
 * Makes a copy of a project.
 * The duplicate has a new identifier and "(copy)" added to the name. It has
 * the same settings and the same constraints. Each copied constraint has a
 * new identifier. The duplicate goes directly after the original project.
 * The operation refuses a project that does not exist. Then the store does
 * not change.
 */
export const duplicateProject =
  (originalId: string): AppThunk<DuplicateProjectResult> =>
  (dispatch, getState) => {
    const original = selectProject(getState(), originalId);

    if (!original) {
      return { duplicated: false };
    }

    const duplicate = copyProject(original, `${original.name} (copy)`);

    dispatch(
      projectsSlice.actions.projectDuplicated({ duplicate, originalId }),
    );

    return { duplicated: true, projectId: duplicate.id };
  };
