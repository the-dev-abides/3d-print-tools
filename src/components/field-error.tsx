import type { JSX } from "react";

interface FieldErrorProps {
  readonly message: string;
  readonly shown: boolean;
}

// The error below a field that has a value that is not permitted.
export const FieldError = ({
  message,
  shown,
}: FieldErrorProps): JSX.Element | null => {
  if (!shown) {
    return null;
  }

  return (
    <p className="text-sm text-destructive" role="alert">
      {message}
    </p>
  );
};
