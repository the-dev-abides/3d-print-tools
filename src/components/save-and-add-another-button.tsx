import type { JSX } from "react";
import { Button } from "@/components/ui/button";

interface SaveAndAddAnotherButtonProps {
  readonly onClick: () => void;
  readonly shown: boolean;
}

/*
 * The button that saves the constraint and then shows an empty dialog.
 * It is not a submit button. Thus Enter in a field does the usual Save.
 */
export const SaveAndAddAnotherButton = ({
  onClick,
  shown,
}: SaveAndAddAnotherButtonProps): JSX.Element | null => {
  if (!shown) {
    return null;
  }

  return (
    <Button onClick={onClick} type="button" variant="secondary">
      Save and add another
    </Button>
  );
};
