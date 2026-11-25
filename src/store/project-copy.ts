import type { Constraint } from "@/store/constraint";
import type { Project } from "@/store/project";

// The data of a project. The identifiers are not necessary.
type ProjectData = Omit<Project, "constraints" | "id"> & {
  readonly constraints: readonly Omit<Constraint, "id">[];
};

/*
 * Makes a new project with the given name from the data of a project.
 * The new project gets a new identifier. Each constraint also gets a new
 * identifier.
 * The function copies all other fields of the project and of each
 * constraint. A new field needs no code here.
 * The duplicate operation and the import operation use this function.
 */
export const copyProject = (source: ProjectData, name: string): Project => ({
  ...source,
  constraints: source.constraints.map((constraint) => ({
    ...constraint,
    id: crypto.randomUUID(),
  })),
  id: crypto.randomUUID(),
  name,
});
