import { selectProject } from "@/store/selectors/projects";

import type { Constraint } from "@/store/constraint";
import type { RootState } from "@/store/root-reducer";

// Gives the constraint with the given identifier, if the project has it.
export const selectConstraint = (
  state: RootState,
  projectId: string,
  constraintId: string,
): Constraint | undefined =>
  selectProject(state, projectId)?.constraints.find(
    (constraint) => constraint.id === constraintId,
  );
