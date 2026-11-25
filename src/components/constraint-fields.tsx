import { useCallback } from "react";

import type { JSX, Ref } from "react";
import { DraftTextField } from "@/components/draft-text-field";
import { WallCountSwitch } from "@/components/wall-count-switch";

import type { WallCount } from "@/store/constraint";
import type {
  ConstraintDraft,
  ConstraintDraftField,
} from "@/store/constraint-draft";

interface ConstraintFieldsProps {
  readonly draft: ConstraintDraft;
  // The label field gets this reference. The form uses it to set the focus.
  readonly labelRef: Ref<HTMLInputElement>;
  readonly onDraftChange: (draft: ConstraintDraft) => void;
  // The fields that show an error.
  readonly refusedFields: readonly ConstraintDraftField[];
}

/*
 * The fields of the constraint dialog: the label, the part size, and the
 * wall count.
 */
export const ConstraintFields = ({
  draft,
  labelRef,
  onDraftChange,
  refusedFields,
}: ConstraintFieldsProps): JSX.Element => {
  const handleWallCountChange = useCallback(
    (wallCount: WallCount) => {
      onDraftChange({ ...draft, wallCount });
    },
    [draft, onDraftChange],
  );

  return (
    <>
      <DraftTextField
        draft={draft}
        errorMessage="Type a label for the constraint."
        field="label"
        inputRef={labelRef}
        isRefused={refusedFields.includes("label")}
        label="Label"
        onDraftChange={onDraftChange}
      />
      <DraftTextField
        draft={draft}
        errorMessage="Type a part size that is more than 0."
        field="partSize"
        inputMode="decimal"
        isRefused={refusedFields.includes("partSize")}
        label="Part size (mm)"
        onDraftChange={onDraftChange}
      />
      <WallCountSwitch
        onWallCountChange={handleWallCountChange}
        wallCount={draft.wallCount}
      />
    </>
  );
};
