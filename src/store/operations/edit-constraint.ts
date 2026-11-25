import { checkConstraintDraft } from "@/store/constraint-draft";
import { projectsSlice } from "@/store/projects-slice";
import { selectConstraint } from "@/store/selectors/constraint";

import type { ConstraintDraft } from "@/store/constraint-draft";
import type { AppThunk } from "@/store/store";

// The result of the edit operation.
export interface EditConstraintResult {
  readonly edited: boolean;
}

/*
 * Replaces the data of a constraint with the data of a constraint draft.
 * The constraint keeps its identifier and its position.
 * The operation refuses a constraint draft that is not permitted. It also
 * refuses a constraint that does not exist. Then the store does not change.
 */
export const editConstraint =
  (
    projectId: string,
    constraintId: string,
    draft: ConstraintDraft,
  ): AppThunk<EditConstraintResult> =>
  (dispatch, getState) => {
    const check = checkConstraintDraft(draft);

    if (
      !check.permitted ||
      !selectConstraint(getState(), projectId, constraintId)
    ) {
      return { edited: false };
    }

    dispatch(
      projectsSlice.actions.constraintEdited({
        constraint: { ...check.values, id: constraintId },
        projectId,
      }),
    );

    return { edited: true };
  };
