import type { PayloadAction } from "@reduxjs/toolkit";
import type { Project } from "@/store/project";

interface ConstraintDeletedPayload {
  readonly constraintId: string;
  readonly projectId: string;
}

// Removes a constraint. The other constraints stay in their sequence.
export const constraintDeleted = (
  projects: Project[],
  action: PayloadAction<ConstraintDeletedPayload>,
): void => {
  const { constraintId, projectId } = action.payload;
  const project = projects.find((item) => item.id === projectId);

  if (project) {
    project.constraints = project.constraints.filter(
      (constraint) => constraint.id !== constraintId,
    );
  }
};
