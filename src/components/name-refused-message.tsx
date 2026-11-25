import type { JSX } from "react";

interface NameRefusedMessageProps {
  readonly shown: boolean;
}

// The error that the form shows after it refused an empty project name.
export const NameRefusedMessage = ({
  shown,
}: NameRefusedMessageProps): JSX.Element | null => {
  if (!shown) {
    return null;
  }

  return (
    <p className="text-sm text-destructive" role="alert">
      Type a name for the project.
    </p>
  );
};
