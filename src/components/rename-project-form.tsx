import { useCallback, useState } from "react";

import type { JSX } from "react";
import { NewProjectNameField } from "@/components/new-project-name-field";
import { RenameProjectFormButtons } from "@/components/rename-project-form-buttons";
import { DialogHeader } from "@/components/ui/dialog-header";
import { DialogTitle } from "@/components/ui/dialog-title";
import { useAppDispatch } from "@/store/hooks";
import { renameProject } from "@/store/operations/rename-project";

import type { Project } from "@/store/project";

interface RenameProjectFormProps {
  readonly onRenamed: () => void;
  readonly project: Project;
}

/*
 * The form for a new name of a project.
 * The name field is the same field as in the form for a new project.
 * A name that is not permitted shows an error and does not change the
 * project. The text in the field is view state until the Save.
 */
export const RenameProjectForm = ({
  onRenamed,
  project,
}: RenameProjectFormProps): JSX.Element => {
  const dispatch = useAppDispatch();
  const [name, setName] = useState(project.name);
  const [isRefused, setIsRefused] = useState(false);

  const rename = useCallback(() => {
    if (dispatch(renameProject(project.id, name)).renamed) {
      onRenamed();

      return;
    }

    setIsRefused(true);
  }, [dispatch, name, onRenamed, project.id]);

  return (
    <form action={rename} className="grid gap-4">
      <DialogHeader>
        <DialogTitle>Rename the project</DialogTitle>
      </DialogHeader>
      <NewProjectNameField
        isRefused={isRefused}
        name={name}
        onNameChange={setName}
      />
      <RenameProjectFormButtons />
    </form>
  );
};
