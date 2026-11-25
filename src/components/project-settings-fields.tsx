import type { JSX } from "react";
import { ProjectSettingField } from "@/components/project-setting-field";

interface ProjectSettingsFieldsProps {
  readonly projectId: string;
}

/*
 * The fields for the settings of one project: the default wall thickness,
 * the default clearance, and the decimal places.
 */
export const ProjectSettingsFields = ({
  projectId,
}: ProjectSettingsFieldsProps): JSX.Element => (
  <div className="grid gap-4 sm:grid-cols-3">
    <ProjectSettingField
      errorMessage="Type a wall thickness that is 0 or more."
      inputMode="decimal"
      label="Default wall thickness (mm)"
      projectId={projectId}
      setting="defaultWallThickness"
    />
    <ProjectSettingField
      errorMessage="Type a clearance that is 0 or more."
      inputMode="decimal"
      label="Default clearance (mm)"
      projectId={projectId}
      setting="defaultClearance"
    />
    <ProjectSettingField
      errorMessage="Type a whole number from 0 to 4."
      inputMode="numeric"
      label="Decimal places"
      projectId={projectId}
      setting="decimalPlaces"
    />
  </div>
);
