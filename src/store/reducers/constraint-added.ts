import type { PayloadAction } from "@reduxjs/toolkit";
import type { Constraint } from "@/store/constraint";
import type { Project } from "@/store/project";

interface ConstraintAddedPayload {
  readonly constraint: Constraint;
  readonly projectId: string;
}

// Adds a new constraint after the constraints that the project already has.
export const constraintAdded = (
  projects: Project[],
  action: PayloadAction<ConstraintAddedPayload>,
): void => {
  const { constraint, projectId } = action.payload;

  projects
    .find((project) => project.id === projectId)
    ?.constraints.push(constraint);
};
