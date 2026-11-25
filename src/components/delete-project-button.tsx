import { useCallback } from "react";

import type { JSX } from "react";
import { Button } from "@/components/ui/button";
import { showMessage } from "@/lib/show-message";
import { useAppDispatch } from "@/store/hooks";
import { deleteProject } from "@/store/operations/delete-project";
import { restoreDeletedProject } from "@/store/operations/restore-deleted-project";

import type { Project } from "@/store/project";

interface DeleteProjectButtonProps {
  readonly project: Project;
}

/*
 * The button that deletes the open project.
 * There is no confirm dialog. The app shows a message with an Undo button.
 * The Undo button restores the project with all its constraints.
 * The Undo button does nothing if the delete is not the last change to the
 * projects, for example after Ctrl+Z. Thus it reverses no different change.
 * The project screen goes to a different screen when its project is deleted.
 */
export const DeleteProjectButton = ({
  project,
}: DeleteProjectButtonProps): JSX.Element => {
  const dispatch = useAppDispatch();

  const handleClick = useCallback(() => {
    if (!dispatch(deleteProject(project.id)).deleted) {
      return;
    }

    showMessage(`The project "${project.name}" was deleted.`, {
      label: "Undo",
      onAction: () => {
        dispatch(restoreDeletedProject(project.id));
      },
    });
  }, [dispatch, project.id, project.name]);

  return (
    <Button onClick={handleClick} variant="destructive">
      Delete
    </Button>
  );
};
