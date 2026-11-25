import { useCallback, useState } from "react";

import type { JSX } from "react";
import { ProjectNameDialog } from "@/components/project-name-dialog";
import { Button } from "@/components/ui/button";
import { useAppDispatch } from "@/store/hooks";
import { renameProject } from "@/store/operations/rename-project";

import type { Project } from "@/store/project";

interface RenameProjectButtonProps {
  readonly project: Project;
}

/*
 * The button that opens the dialog for a new name of the open project.
 * The dialog starts with the current name of the project.
 */
export const RenameProjectButton = ({
  project,
}: RenameProjectButtonProps): JSX.Element => {
  const dispatch = useAppDispatch();
  const [isOpen, setIsOpen] = useState(false);

  const handleClick = useCallback(() => {
    setIsOpen(true);
  }, []);

  const handleSave = useCallback(
    (name: string) => dispatch(renameProject(project.id, name)).renamed,
    [dispatch, project.id],
  );

  return (
    <>
      <Button onClick={handleClick} variant="outline">
        Rename
      </Button>
      <ProjectNameDialog
        initialName={project.name}
        isOpen={isOpen}
        onOpenChange={setIsOpen}
        onSave={handleSave}
        saveLabel="Save"
        title="Rename the project"
      />
    </>
  );
};
