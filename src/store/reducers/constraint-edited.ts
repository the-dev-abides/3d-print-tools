import type { PayloadAction } from "@reduxjs/toolkit";
import { findProject } from "@/store/project";

import type { Constraint } from "@/store/constraint";
import type { Project } from "@/store/project";

interface ConstraintEditedPayload {
  // The new data of the constraint. Its identifier does not change.
  readonly constraint: Constraint;
  readonly projectId: string;
}

/*
 * Replaces a constraint with its new data.
 * The constraint keeps its position in the sequence of the constraints.
 */
export const constraintEdited = (
  projects: Project[],
  action: PayloadAction<ConstraintEditedPayload>,
): void => {
  const { constraint, projectId } = action.payload;
  const constraints = findProject(projects, projectId)?.constraints;
  const previous = constraints?.find((item) => item.id === constraint.id);

  if (constraints && previous) {
    constraints[constraints.indexOf(previous)] = constraint;
  }
};
