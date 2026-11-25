import { createSelector } from "@reduxjs/toolkit";

import { formatLength } from "@/store/calculation/format-length";
import { calculateSizes } from "@/store/calculation/sizes";
import { checkConstraintDraft } from "@/store/constraint-draft";
import { selectProject } from "@/store/selectors/projects";

import type {
  ConstraintDraft,
  ConstraintDraftField,
} from "@/store/constraint-draft";
import type { RootState } from "@/store/root-reducer";

/*
 * The sizes that the constraint dialog shows for a constraint draft.
 * A draft that is not permitted has no sizes. It has the names of the fields
 * that have a bad value.
 */
type DraftSizes =
  | {
      readonly innerSize: string;
      readonly outerSize: string;
      readonly permitted: true;
    }
  | {
      readonly permitted: false;
      readonly refusedFields: readonly ConstraintDraftField[];
    };

const noSizes: DraftSizes = { permitted: false, refusedFields: [] };

const selectDraft = (
  _state: RootState,
  _projectId: string,
  draft: ConstraintDraft,
): ConstraintDraft => draft;

/*
 * Gives the inner size and the outer size of a constraint draft as formatted
 * text, with the settings of the project.
 * A project that does not exist gives no sizes.
 */
const selectDraftSizes = createSelector(
  [selectProject, selectDraft],
  (project, draft): DraftSizes => {
    const check = checkConstraintDraft(draft);

    if (!project) {
      return noSizes;
    }

    if (!check.permitted) {
      return check;
    }

    const sizes = calculateSizes(project, check.values);

    return {
      innerSize: formatLength(sizes.innerSize, project.decimalPlaces),
      outerSize: formatLength(sizes.outerSize, project.decimalPlaces),
      permitted: true,
    };
  },
);

export type { DraftSizes };

export { selectDraftSizes };
