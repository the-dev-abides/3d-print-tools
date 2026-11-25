/*
 * A project file is the JSON text of one exported project.
 * All the code that knows the format of a project file is in this module.
 */
import { z } from "zod";

import { constraintSchema } from "@/store/constraint";
import { jsonTextSchema } from "@/store/json-text";
import { projectSchema } from "@/store/project";

import type { Project } from "@/store/project";

// Increase this number when the format of the project file changes.
const schemaVersion = 1;

/*
 * A project file has no identifiers.
 * An import gives new identifiers to the project and to its constraints.
 */
const fileProjectSchema = projectSchema.omit({ id: true }).extend({
  constraints: z.array(constraintSchema.omit({ id: true })),
});

const versionSchema = z.object({ schemaVersion: z.number() });

const fileSchema = z.object({
  project: fileProjectSchema,
  schemaVersion: z.literal(schemaVersion),
});

// The data of a project that a project file supplies.
type FileProject = z.infer<typeof fileProjectSchema>;

// The cause of the refusal of a project file.
type ProjectFileProblem = "notJson" | "notProject" | "unknownSchemaVersion";

// The result of the read of a project file.
type ProjectFileRead =
  | { readonly problem: ProjectFileProblem; readonly valid: false }
  | { readonly project: FileProject; readonly valid: true };

// The number of spaces for each level of the JSON text.
const indent = 2;

// Gives the text of the project file of a project.
const writeProjectFile = (project: Project): string =>
  JSON.stringify(
    { project: fileProjectSchema.parse(project), schemaVersion },
    null,
    indent,
  );

/*
 * Reads and validates the text of a project file.
 * Text that is not valid gives the cause of the refusal.
 */
const readProjectFile = (text: string): ProjectFileRead => {
  const json = jsonTextSchema.safeParse(text);

  if (!json.success) {
    return { problem: "notJson", valid: false };
  }

  const version = versionSchema.safeParse(json.data);

  if (version.success && version.data.schemaVersion !== schemaVersion) {
    return { problem: "unknownSchemaVersion", valid: false };
  }

  const file = fileSchema.safeParse(json.data);

  if (!file.success) {
    return { problem: "notProject", valid: false };
  }

  return { project: file.data.project, valid: true };
};

export type { FileProject, ProjectFileProblem, ProjectFileRead };

export { readProjectFile, writeProjectFile };
