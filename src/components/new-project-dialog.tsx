import { useCallback } from "react";

import type { JSX } from "react";
import { NewProjectForm } from "@/components/new-project-form";
import { Dialog } from "@/components/ui/dialog";
import { DialogContent } from "@/components/ui/dialog-content";

interface NewProjectDialogProps {
  readonly isOpen: boolean;
  readonly onOpenChange: (isOpen: boolean) => void;
}

/*
 * The dialog in which the user types the name of a new project.
 * The form is not in the page while the dialog is closed. Thus each open
 * dialog starts with an empty name.
 */
export const NewProjectDialog = ({
  isOpen,
  onOpenChange,
}: NewProjectDialogProps): JSX.Element => {
  const handleCreated = useCallback(() => {
    onOpenChange(false);
  }, [onOpenChange]);

  return (
    <Dialog onOpenChange={onOpenChange} open={isOpen}>
      <DialogContent>
        <NewProjectForm onCreated={handleCreated} />
      </DialogContent>
    </Dialog>
  );
};
