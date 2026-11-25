import { useParams } from "react-router";

import type { JSX } from "react";
import { ExportProjectButton } from "@/components/export-project-button";
import { EnclosureCalculator } from "@/screens/enclosure-calculator";
import { NotFoundScreen } from "@/screens/not-found-screen";
import { useAppSelector } from "@/store/hooks";
import { selectProject } from "@/store/selectors/projects";

// The screen of one open project. It shows the enclosure calculator.
export const ProjectScreen = (): JSX.Element => {
  const { projectId = "" } = useParams();
  const project = useAppSelector((state) => selectProject(state, projectId));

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
