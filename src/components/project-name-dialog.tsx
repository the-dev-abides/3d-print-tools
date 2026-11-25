import { useCallback } from "react";

import type { JSX } from "react";
import { ProjectNameForm } from "@/components/project-name-form";
import { Dialog } from "@/components/ui/dialog";
import { DialogContent } from "@/components/ui/dialog-content";

import type { ProjectNameFormProps } from "@/components/project-name-form";

type ProjectNameDialogProps = Omit<ProjectNameFormProps, "onClose"> & {
  readonly isOpen: boolean;
  readonly onOpenChange: (isOpen: boolean) => void;
};

/*
 * The one dialog for the name of a new project and for a rename.
 * The form is not in the page while the dialog is closed. Thus each open
 * dialog starts with `initialName`, and Cancel discards the input.
 */
export const ProjectNameDialog = ({
  isOpen,
  onOpenChange,
  ...formProps
}: ProjectNameDialogProps): JSX.Element => {
  const handleClose = useCallback(() => {
    onOpenChange(false);
  }, [onOpenChange]);

  return (
    <Dialog onOpenChange={onOpenChange} open={isOpen}>
      <DialogContent>
        <ProjectNameForm {...formProps} onClose={handleClose} />
      </DialogContent>
    </Dialog>
  );
};
