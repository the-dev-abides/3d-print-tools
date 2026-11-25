import type { PayloadAction } from "@reduxjs/toolkit";
import type { Constraint } from "@/store/constraint";
import type { Project } from "@/store/project";

interface ConstraintEditedPayload {
  // The new data of the constraint. Its identifier does not change.
  readonly constraint: Constraint;
  readonly projectId: string;
}

const notFound = -1;

/*
 * Replaces a constraint with its new data.
 * The constraint keeps its position in the sequence of the constraints.
 */
export const constraintEdited = (
  projects: Project[],
  action: PayloadAction<ConstraintEditedPayload>,
): void => {
  const { constraint, projectId } = action.payload;
  const constraints = projects.find(
    (project) => project.id === projectId,
  )?.constraints;
  const index =
    constraints?.findIndex((item) => item.id === constraint.id) ?? notFound;

  if (constraints && index !== notFound) {
    constraints[index] = constraint;
  }
};
