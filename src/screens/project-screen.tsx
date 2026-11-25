import { Navigate, useParams } from "react-router";

import type { JSX } from "react";
import { ExportProjectButton } from "@/components/export-project-button";
import { startAddress } from "@/lib/page-addresses";
import { EnclosureCalculator } from "@/screens/enclosure-calculator";
import { NotFoundScreen } from "@/screens/not-found-screen";
import { useWasProjectOpen } from "@/screens/use-was-project-open";
import { useAppSelector } from "@/store/hooks";
import { selectProject } from "@/store/selectors/projects";

/*
 * The screen of one open project. It shows the enclosure calculator.
 * If an undo or a redo removes the open project, the app goes to the start
 * address. That address shows the project list or the first-start screen.
 */
export const ProjectScreen = (): JSX.Element => {
  const { projectId = "" } = useParams();
  const project = useAppSelector((state) => selectProject(state, projectId));
  const wasOpen = useWasProjectOpen(projectId, Boolean(project));

  if (wasOpen) {
    return <Navigate replace to={startAddress} />;
  }

  if (!project) {
    return <NotFoundScreen message="This project does not exist." />;
  }

  return (
    <div className="flex flex-col gap-6">
      <h2 className="text-2xl font-semibold">{project.name}</h2>
      <ExportProjectButton projectId={project.id} />
      <EnclosureCalculator projectId={project.id} />
    </div>
  );
};
