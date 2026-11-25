import { readProjectFile } from "@/store/project-file";
import { projectsSlice } from "@/store/projects-slice";

import type { ProjectFileProblem } from "@/store/project-file";
import type { AppThunk } from "@/store/store";

// The result of the import operation.
export type ImportProjectResult =
  | { readonly imported: false; readonly problem: ProjectFileProblem }
  | { readonly imported: true; readonly projectId: string };

/*
 * Imports a project from the text of a project file.
 * The operation always adds a new project. The new project has a new
 * identifier and "(imported)" after its name. Each constraint also gets a
 * new identifier.
 * The operation refuses text that is not a valid project file. Then the
 * store does not change.
 */
export const importProject =
  (text: string): AppThunk<ImportProjectResult> =>
  (dispatch) => {
    const file = readProjectFile(text);

    if (!file.valid) {
      return { imported: false, problem: file.problem };
    }

    const projectId = crypto.randomUUID();

    dispatch(
      projectsSlice.actions.projectCreated({
        ...file.project,
        constraints: file.project.constraints.map((constraint) => ({
          ...constraint,
          id: crypto.randomUUID(),
        })),
        id: projectId,
        name: `${file.project.name} (imported)`,
      }),
    );

    return { imported: true, projectId };
  };
