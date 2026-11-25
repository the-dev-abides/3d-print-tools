import { useCallback } from "react";

import type { JSX } from "react";
import { RenameProjectForm } from "@/components/rename-project-form";
import { Dialog } from "@/components/ui/dialog";
import { DialogContent } from "@/components/ui/dialog-content";

import type { Project } from "@/store/project";

interface RenameProjectDialogProps {
  readonly isOpen: boolean;
  readonly onOpenChange: (isOpen: boolean) => void;
  readonly project: Project;
}

/*
 * The dialog in which the user types a new name for a project.
 * The form is not in the page while the dialog is closed. Thus each open
 * dialog starts with the current name of the project.
 */
export const RenameProjectDialog = ({
  isOpen,
  onOpenChange,
  project,
}: RenameProjectDialogProps): JSX.Element => {
  const handleRenamed = useCallback(() => {
    onOpenChange(false);
  }, [onOpenChange]);

  return (
    <Dialog onOpenChange={onOpenChange} open={isOpen}>
      <DialogContent>
        <RenameProjectForm onRenamed={handleRenamed} project={project} />
      </DialogContent>
    </Dialog>
  );
};
