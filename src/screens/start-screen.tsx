import { Navigate } from "react-router";

import type { JSX } from "react";
import { ImportProjectControl } from "@/components/import-project-control";
import { NewProjectButton } from "@/components/new-project-button";
import { enclosureAddress } from "@/lib/page-addresses";
import { useAppSelector } from "@/store/hooks";
import { selectProjects } from "@/store/selectors/projects";

/*
 * The screen at the start address.
 * With no projects, it is the first-start screen. If there is a project,
 * the app goes to the first project.
 */
export const StartScreen = (): JSX.Element => {
  const [firstProject] = useAppSelector(selectProjects);

  if (firstProject) {
    return <Navigate replace to={enclosureAddress(firstProject.id)} />;
  }

  return (
    <section className="flex flex-col items-start gap-4">
      <h2 className="text-2xl font-semibold">No projects</h2>
      <p className="text-muted-foreground">
        A project holds the constraints of one design. Create a project to
        start.
      </p>
      <NewProjectButton />
      <ImportProjectControl />
    </section>
  );
};
