import type { JSX } from "react";
import { DeleteProjectButton } from "@/components/delete-project-button";
import { DuplicateProjectButton } from "@/components/duplicate-project-button";
import { ExportProjectButton } from "@/components/export-project-button";
import { RenameProjectButton } from "@/components/rename-project-button";

import type { Project } from "@/store/project";

interface ProjectActionsProps {
  readonly project: Project;
}

/*
 * The buttons for the operations on the open project: the rename, the
 * duplicate, the export, and the delete.
 * Put a new button for a project operation here.
 */
export const ProjectActions = ({
  project,
}: ProjectActionsProps): JSX.Element => (
  <div className="flex flex-wrap items-center gap-2">
    <RenameProjectButton project={project} />
    <DuplicateProjectButton projectId={project.id} />
    <ExportProjectButton projectId={project.id} />
    <DeleteProjectButton project={project} />
  </div>
);
