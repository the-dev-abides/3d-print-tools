import type { JSX } from "react";
import { ProjectActions } from "@/components/project-actions";

import type { Project } from "@/store/project";

interface ProjectHeadingProps {
  readonly project: Project;
}

// The name of the open project and the buttons for the project operations.
export const ProjectHeading = ({
  project,
}: ProjectHeadingProps): JSX.Element => (
  <div className="flex flex-wrap items-center justify-between gap-4">
    <h2 className="text-2xl font-semibold">{project.name}</h2>
    <ProjectActions project={project} />
  </div>
);
