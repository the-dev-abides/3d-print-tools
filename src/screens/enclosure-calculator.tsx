import type { JSX } from "react";
import { AddConstraintButton } from "@/components/add-constraint-button";
import { ConstraintsTable } from "@/components/constraints-table";
import { ProjectSettingsFields } from "@/components/project-settings-fields";

interface EnclosureCalculatorProps {
  readonly projectId: string;
}

// The enclosure calculator of the open project.
export const EnclosureCalculator = ({
  projectId,
}: EnclosureCalculatorProps): JSX.Element => (
  <section className="flex flex-col gap-4">
    <div className="flex items-center justify-between gap-4">
      <h3 className="text-lg font-medium">Enclosure calculator</h3>
      <AddConstraintButton projectId={projectId} />
    </div>
    <ProjectSettingsFields key={projectId} projectId={projectId} />
    <ConstraintsTable projectId={projectId} />
  </section>
);
