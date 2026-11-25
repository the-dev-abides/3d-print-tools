import type { JSX } from "react";
import { ImportProjectControl } from "@/components/import-project-control";
import { NewProjectButton } from "@/components/new-project-button";
import { ProjectLink } from "@/components/project-link";
import { useAppSelector } from "@/store/hooks";
import { selectProjects } from "@/store/selectors/projects";

const noProjects = 0;

/*
 * The sidebar lists all projects. It has the "New project" button and the
 * import control.
 * With no projects, the app shows no sidebar. Then the first-start screen
 * has the "New project" button and the import control.
 */
export const ProjectSidebar = (): JSX.Element | null => {
  const projects = useAppSelector(selectProjects);

  if (projects.length === noProjects) {
    return null;
  }

  return (
    <nav
      aria-label="Projects"
      className="flex w-60 flex-col gap-3 border-r p-3"
    >
      <NewProjectButton />
      <ImportProjectControl />
      <ul className="flex flex-col gap-1">
        {projects.map((project) => (
          <ProjectLink key={project.id} project={project} />
        ))}
      </ul>
    </nav>
  );
};
