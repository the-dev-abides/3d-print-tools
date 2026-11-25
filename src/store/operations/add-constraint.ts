import { checkConstraintDraft } from "@/store/constraint-draft";
import { projectsSlice } from "@/store/projects-slice";
import { selectProject } from "@/store/selectors/projects";

import type { ConstraintDraft } from "@/store/constraint-draft";
import type { AppThunk } from "@/store/store";

// The result of the add operation.
export type AddConstraintResult =
  | { readonly added: false }
  | { readonly added: true; readonly constraintId: string };

/*
 * Adds a constraint to a project.
 * The operation refuses a constraint draft that is not permitted. It also
 * refuses a project that does not exist. Then the store does not change.
 */
export const addConstraint =
  (projectId: string, draft: ConstraintDraft): AppThunk<AddConstraintResult> =>
  (dispatch, getState) => {
    const check = checkConstraintDraft(draft);

    if (!check.permitted || !selectProject(getState(), projectId)) {
      return { added: false };
    }

    const constraintId = crypto.randomUUID();

    dispatch(
      projectsSlice.actions.constraintAdded({
        constraint: { ...check.values, id: constraintId },
        projectId,
      }),
    );

    return { added: true, constraintId };
  };
