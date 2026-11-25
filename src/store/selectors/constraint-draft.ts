import { createSelector } from "@reduxjs/toolkit";

import { draftFromConstraint } from "@/store/draft-from-constraint";
import { selectConstraint } from "@/store/selectors/constraint";

import type { ConstraintDraft } from "@/store/constraint-draft";

/*
 * Gives the constraint draft that the edit dialog starts with.
 * A constraint that does not exist gives no draft.
 */
export const selectConstraintDraft = createSelector(
  [selectConstraint],
  (constraint): ConstraintDraft | undefined =>
    constraint && draftFromConstraint(constraint),
);
