import { useCallback } from "react";

import type { JSX } from "react";
import { ConstraintForm } from "@/components/constraint-form";
import { Dialog } from "@/components/ui/dialog";
import { DialogContent } from "@/components/ui/dialog-content";

import type { ConstraintFormProps } from "@/components/constraint-form";

type ConstraintDialogProps = Omit<ConstraintFormProps, "onClose"> & {
  readonly isOpen: boolean;
  readonly onOpenChange: (isOpen: boolean) => void;
};

/*
 * The one dialog for the add and the edit of a constraint.
 * The form is not in the page while the dialog is closed. Thus each open
 * dialog starts with `initialDraft`, and Cancel discards the input.
 */
export const ConstraintDialog = ({
  isOpen,
  onOpenChange,
  ...formProps
}: ConstraintDialogProps): JSX.Element => {
  const handleClose = useCallback(() => {
    onOpenChange(false);
  }, [onOpenChange]);

  return (
    <Dialog onOpenChange={onOpenChange} open={isOpen}>
      <DialogContent>
        <ConstraintForm {...formProps} onClose={handleClose} />
      </DialogContent>
    </Dialog>
  );
};
