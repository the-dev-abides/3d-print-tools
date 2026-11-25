import { projectNameSchema } from "@/store/project";
import { projectsSlice } from "@/store/projects-slice";
import { selectProject } from "@/store/selectors/projects";

import type { AppThunk } from "@/store/store";

// The result of the rename operation.
export interface RenameProjectResult {
  readonly renamed: boolean;
}

/*
 * Gives a project a new name.
 * The operation refuses a name that is not permitted. It also refuses a
 * project that does not exist. Then the store does not change.
 */
export const renameProject =
  (projectId: string, name: string): AppThunk<RenameProjectResult> =>
  (dispatch, getState) => {
    const permittedName = projectNameSchema.safeParse(name);

    if (!permittedName.success || !selectProject(getState(), projectId)) {
      return { renamed: false };
    }

    dispatch(
      projectsSlice.actions.projectRenamed({
        name: permittedName.data,
        projectId,
      }),
    );

    return { renamed: true };
  };
