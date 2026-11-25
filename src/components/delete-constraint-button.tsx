import type { JSX } from "react";
import { Button } from "@/components/ui/button";

interface DeleteConstraintButtonProps {
  // The dialog for a new constraint supplies no function.
  readonly onClick: (() => void) | null;
}

/*
 * The button that deletes the constraint of the edit dialog.
 * It is not a submit button. Thus Enter in a field does the usual Save.
 * The button is at the left of the dialog, away from Save.
 */
export const DeleteConstraintButton = ({
  onClick,
}: DeleteConstraintButtonProps): JSX.Element | null => {
  if (!onClick) {
    return null;
  }

  return (
    <Button
      className="sm:mr-auto"
      onClick={onClick}
      type="button"
      variant="destructive"
    >
      Delete
    </Button>
  );
};
