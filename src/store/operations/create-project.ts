import { newProjectSettings, projectNameSchema } from "@/store/project";
import { projectsSlice } from "@/store/projects-slice";

import type { AppThunk } from "@/store/store";

// The result of the create operation.
export type CreateProjectResult =
  | { readonly created: false }
  | { readonly created: true; readonly projectId: string };

/*
 * Creates a project with the given name and the default settings.
 * The operation refuses a name that is not permitted. Then the store does
 * not change.
 */
export const createProject =
  (name: string): AppThunk<CreateProjectResult> =>
  (dispatch) => {
    const permittedName = projectNameSchema.safeParse(name);

    if (!permittedName.success) {
      return { created: false };
    }

    const projectId = crypto.randomUUID();

    dispatch(
      projectsSlice.actions.projectCreated({
        ...newProjectSettings,
        constraints: [],
        id: projectId,
        name: permittedName.data,
      }),
    );

    return { created: true, projectId };
  };
