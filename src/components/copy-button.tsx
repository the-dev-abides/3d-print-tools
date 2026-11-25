import { CopyIcon } from "lucide-react";
import { useCallback } from "react";

import type { JSX } from "react";
import { Button } from "@/components/ui/button";
import { copyText } from "@/lib/copy-text";

interface CopyButtonProps {
  // The accessible name of the button, for example "Copy the inner size".
  readonly label: string;
  // The text to copy. Empty text disables the button.
  readonly text: string;
}

const noText = "";

// A button that copies one text to the clipboard and shows a confirmation.
export const CopyButton = ({ label, text }: CopyButtonProps): JSX.Element => {
  const handleClick = useCallback(() => {
    copyText(text);
  }, [text]);

  return (
    <Button
      aria-label={label}
      disabled={text === noText}
      onClick={handleClick}
      size="icon-xs"
      title={label}
      variant="ghost"
    >
      <CopyIcon aria-hidden="true" />
    </Button>
  );
};
