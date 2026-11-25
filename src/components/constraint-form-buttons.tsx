import type { JSX } from "react";
import { DeleteConstraintButton } from "@/components/delete-constraint-button";
import { SaveAndAddAnotherButton } from "@/components/save-and-add-another-button";
import { Button } from "@/components/ui/button";
import { DialogClose } from "@/components/ui/dialog-close";
import { DialogFooter } from "@/components/ui/dialog-footer";

interface ConstraintFormButtonsProps {
  readonly canAddAnother: boolean;
  // The form shows the Delete button if this is a function.
  readonly onDelete: (() => void) | null;
  readonly onSaveAndAddAnother: () => void;
}

/*
 * The buttons of the constraint dialog.
 * Save is the one submit button, so Enter in a field does a Save.
 */
export const ConstraintFormButtons = ({
  canAddAnother,
  onDelete,
  onSaveAndAddAnother,
}: ConstraintFormButtonsProps): JSX.Element => (
  <DialogFooter>
    <DeleteConstraintButton onClick={onDelete} />
    <DialogClose render={<Button variant="outline" />}>Cancel</DialogClose>
    <SaveAndAddAnotherButton
      onClick={onSaveAndAddAnother}
      shown={canAddAnother}
    />
    <Button type="submit">Save</Button>
  </DialogFooter>
);
