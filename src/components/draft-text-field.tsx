import { useCallback, useId } from "react";

import type { ChangeEvent, ComponentProps, JSX, Ref } from "react";
import { FieldError } from "@/components/field-error";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import type { ConstraintDraft } from "@/store/constraint-draft";

interface DraftTextFieldProps {
  readonly draft: ConstraintDraft;
  readonly errorMessage: string;
  // The field of the constraint draft that holds the typed text.
  readonly field:
    "clearanceOverride" | "label" | "partSize" | "wallThicknessOverride";
  readonly inputMode?: ComponentProps<"input">["inputMode"];
  readonly inputRef?: Ref<HTMLInputElement>;
  readonly isRefused: boolean;
  readonly label: string;
  readonly onDraftChange: (draft: ConstraintDraft) => void;
  // The grey text that an empty field shows.
  readonly placeholder?: string;
}

/*
 * One text field of the constraint dialog, with its name and its error.
 * The field shows and changes one field of the constraint draft.
 */
export const DraftTextField = ({
  draft,
  errorMessage,
  field,
  inputMode = "text",
  inputRef,
  isRefused,
  label,
  onDraftChange,
  placeholder = "",
}: DraftTextFieldProps): JSX.Element => {
  const id = useId();

  const handleChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      onDraftChange({ ...draft, [field]: event.target.value });
    },
    [draft, field, onDraftChange],
  );

  return (
    <div className="grid gap-2">
      <Label htmlFor={id}>{label}</Label>
      <Input
        aria-invalid={isRefused}
        autoComplete="off"
        id={id}
        inputMode={inputMode}
        onChange={handleChange}
        placeholder={placeholder}
        ref={inputRef}
        value={draft[field] ?? ""}
      />
      <FieldError message={errorMessage} shown={isRefused} />
    </div>
  );
};
