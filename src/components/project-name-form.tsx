import { useCallback, useState } from "react";

import type { JSX } from "react";
import { ProjectNameField } from "@/components/project-name-field";
import { Button } from "@/components/ui/button";
import { DialogClose } from "@/components/ui/dialog-close";
import { DialogFooter } from "@/components/ui/dialog-footer";
import { DialogHeader } from "@/components/ui/dialog-header";
import { DialogTitle } from "@/components/ui/dialog-title";

interface ProjectNameFormProps {
  // The name that the form starts with.
  readonly initialName: string;
  readonly onClose: () => void;
  // Saves the name in the store. The result is false for a refused name.
  readonly onSave: (name: string) => Promise<boolean> | boolean;
  // The text of the submit button.
  readonly saveLabel: string;
  readonly title: string;
}

/*
 * The form for the name of a project.
 * The form does the create and the rename of a project. `initialName` and
 * `onSave` make the difference.
 * A name that is not permitted shows an error, and the store does not
 * change. The text in the field is view state until the Save.
 * The form has a form action, because a form action can wait for the change
 * of the page address. After a form action, React resets each field of the
 * form. React keeps the text of a text field, so this form shows the correct
 * name. Do not add a field of a different type to a form with a form action.
 */
const ProjectNameForm = ({
  initialName,
  onClose,
  onSave,
  saveLabel,
  title,
}: ProjectNameFormProps): JSX.Element => {
  const [name, setName] = useState(initialName);
  const [isRefused, setIsRefused] = useState(false);

  const save = useCallback(async () => {
    const isSaved = await onSave(name);

    setIsRefused(!isSaved);

    if (isSaved) {
      onClose();
    }
  }, [name, onClose, onSave]);

  return (
    <form action={save} className="grid gap-4">
      <DialogHeader>
        <DialogTitle>{title}</DialogTitle>
      </DialogHeader>
      <ProjectNameField
        isRefused={isRefused}
        name={name}
        onNameChange={setName}
      />
      <DialogFooter>
        <DialogClose render={<Button variant="outline" />}>Cancel</DialogClose>
        <Button type="submit">{saveLabel}</Button>
      </DialogFooter>
    </form>
  );
};

export type { ProjectNameFormProps };

export { ProjectNameForm };
