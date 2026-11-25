import { useId } from "react";

import type { ComponentProps, JSX } from "react";
import { FieldError } from "@/components/field-error";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useProjectSettingField } from "@/components/use-project-setting-field";

import type { ProjectSettingName } from "@/store/reducers/project-setting-changed";

interface ProjectSettingFieldProps {
  readonly errorMessage: string;
  readonly inputMode: ComponentProps<"input">["inputMode"];
  readonly label: string;
  readonly projectId: string;
  readonly setting: ProjectSettingName;
}

/*
 * The field for one project setting, with its name and its error.
 * A change applies when the user presses Enter or leaves the field.
 */
export const ProjectSettingField = ({
  errorMessage,
  inputMode,
  label,
  projectId,
  setting,
}: ProjectSettingFieldProps): JSX.Element => {
  const id = useId();
  const field = useProjectSettingField({ projectId, setting });

  return (
    <div className="grid content-start gap-2">
      <Label htmlFor={id}>{label}</Label>
      <Input
        aria-invalid={field.isRefused}
        autoComplete="off"
        id={id}
        inputMode={inputMode}
        onBlur={field.handleBlur}
        onChange={field.handleChange}
        onKeyDown={field.handleKeyDown}
        value={field.value}
      />
      <FieldError message={errorMessage} shown={field.isRefused} />
    </div>
  );
};
