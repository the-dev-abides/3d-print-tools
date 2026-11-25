import { useCallback } from "react";

import type { ChangeEvent, JSX } from "react";
import { NameRefusedMessage } from "@/components/name-refused-message";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface NewProjectNameFieldProps {
  readonly isRefused: boolean;
  readonly name: string;
  readonly onNameChange: (name: string) => void;
}

const nameFieldId = "new-project-name";

// The name field of the form for a new project, with its error message.
export const NewProjectNameField = ({
  isRefused,
  name,
  onNameChange,
}: NewProjectNameFieldProps): JSX.Element => {
  const handleChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      onNameChange(event.target.value);
    },
    [onNameChange],
  );

  return (
    <>
      <Label htmlFor={nameFieldId}>Name</Label>
      <Input
        aria-invalid={isRefused}
        autoComplete="off"
        id={nameFieldId}
        onChange={handleChange}
        value={name}
      />
      <NameRefusedMessage shown={isRefused} />
    </>
  );
};
