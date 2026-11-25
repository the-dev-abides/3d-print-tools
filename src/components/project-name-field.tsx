import { useCallback, useId } from "react";

import type { ChangeEvent, JSX } from "react";
import { FieldError } from "@/components/field-error";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface ProjectNameFieldProps {
  // The field shows an error if this is true.
  readonly isRefused: boolean;
  readonly name: string;
  readonly onNameChange: (name: string) => void;
}

/*
 * The field for the name of a project, with its error.
 * The dialog for a new project and the dialog for a rename use this field.
 */
export const ProjectNameField = ({
  isRefused,
  name,
  onNameChange,
}: ProjectNameFieldProps): JSX.Element => {
  const id = useId();

  const handleChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      onNameChange(event.target.value);
    },
    [onNameChange],
  );

  return (
    <>
      <Label htmlFor={id}>Name</Label>
      <Input
        aria-invalid={isRefused}
        autoComplete="off"
        id={id}
        onChange={handleChange}
        value={name}
      />
      <FieldError message="Type a name for the project." shown={isRefused} />
    </>
  );
};
