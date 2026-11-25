import { createSelector } from "@reduxjs/toolkit";

import { writeProjectFile } from "@/store/project-file";
import { selectProject } from "@/store/selectors/projects";

// The file that the browser downloads for an export.
interface ProjectFile {
  readonly fileName: string;
  readonly text: string;
}

// The characters that a file name cannot have in each operating system.
const notPermittedInFileName = /[\\/:*?"<>|]/gu;

/*
 * Gives the project file of a project: the file name and the JSON text.
 * The file name has the project name.
 * A project that does not exist gives no file.
 */
const selectProjectFile = createSelector(
  [selectProject],
  (project): ProjectFile | null => {
    if (!project) {
      return null;
    }

    return {
      fileName: `${project.name.replaceAll(notPermittedInFileName, "-")}.json`,
      text: writeProjectFile(project),
    };
  },
);

export type { ProjectFile };

export { selectProjectFile };
