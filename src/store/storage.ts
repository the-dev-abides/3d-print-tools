/*
 * All the code that reads and writes the browser storage is in this module.
 * A change to a different storage, for example IndexedDB, changes only this
 * module.
 */
import { z } from "zod";

import { projectSchema } from "@/store/project";

import type { Project } from "@/store/project";

// The part of the browser storage that the app uses.
type ProjectStorage = Pick<Storage, "getItem" | "setItem">;

// Increase this number when the format of the saved data changes.
const schemaVersion = 1;

const projectsKey = "3d-print-tools/projects";

// The app keeps saved data that is not valid under this key.
const notValidKey = "3d-print-tools/projects-not-valid";

const savedDataSchema = z.object({
  projects: z.array(projectSchema),
  schemaVersion: z.literal(schemaVersion),
});

const jsonSchema = z.string().transform((text, context): unknown => {
  try {
    return JSON.parse(text);
  } catch {
    context.addIssue({ code: "custom", message: "The text is not JSON." });

    return z.NEVER;
  }
});

/*
 * Reads the saved projects.
 * If the saved data is not valid, the result is no projects. Then the
 * function keeps the bad text under a separate key, so the data is not lost.
 */
const loadProjects = (storage: ProjectStorage): Project[] => {
  const text = storage.getItem(projectsKey);

  if (text === null) {
    return [];
  }

  const savedData = jsonSchema.pipe(savedDataSchema).safeParse(text);

  if (!savedData.success) {
    storage.setItem(notValidKey, text);

    return [];
  }

  return savedData.data.projects;
};

// Writes all projects, with the schema version number.
const saveProjects = (
  storage: ProjectStorage,
  projects: readonly Project[],
): void => {
  storage.setItem(projectsKey, JSON.stringify({ projects, schemaVersion }));
};

export type { ProjectStorage };

export { loadProjects, saveProjects };
