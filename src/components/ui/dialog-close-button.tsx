import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import { XIcon } from "lucide-react";

import type { JSX } from "react";
import { Button } from "@/components/ui/button";

interface DialogCloseButtonProps {
  readonly shown: boolean;
}

// The button with a cross at the top corner of a dialog.
export const DialogCloseButton = ({
  shown,
}: DialogCloseButtonProps): JSX.Element | null => {
  if (!shown) {
    return null;
  }

  return (
    <DialogPrimitive.Close
      data-slot="dialog-close"
      render={
        <Button
          className="absolute top-2 right-2"
          size="icon-sm"
          variant="ghost"
        />
      }
    >
      <XIcon />
      <span className="sr-only">Close</span>
    </DialogPrimitive.Close>
  );
};
