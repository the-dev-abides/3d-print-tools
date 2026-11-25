import type { JSX } from "react";
import { DraftTextField } from "@/components/draft-text-field";
import { useAppSelector } from "@/store/hooks";
import { selectProjectSettings } from "@/store/selectors/project-settings";

import type {
  ConstraintDraft,
  ConstraintDraftField,
} from "@/store/constraint-draft";

interface OverrideFieldsProps {
  readonly draft: ConstraintDraft;
  readonly onDraftChange: (draft: ConstraintDraft) => void;
  // The project that supplies the defaults.
  readonly projectId: string;
  // The fields that show an error.
  readonly refusedFields: readonly ConstraintDraftField[];
}

/*
 * The override fields of the constraint dialog: the wall thickness override
 * and the clearance override.
 * An empty field shows the project default in grey. An empty field gives a
 * constraint with no override.
 */
export const OverrideFields = ({
  draft,
  onDraftChange,
  projectId,
  refusedFields,
}: OverrideFieldsProps): JSX.Element => {
  const settings = useAppSelector((state) =>
    selectProjectSettings(state, projectId),
  );

  return (
    <div className="grid grid-cols-2 gap-4">
      <DraftTextField
        draft={draft}
        errorMessage="Type a wall thickness that is 0 or more, or no value."
        field="wallThicknessOverride"
        inputMode="decimal"
        isRefused={refusedFields.includes("wallThicknessOverride")}
        label="Wall thickness override (mm)"
        onDraftChange={onDraftChange}
        placeholder={settings?.defaultWallThickness ?? ""}
      />
      <DraftTextField
        draft={draft}
        errorMessage="Type a clearance that is 0 or more, or no value."
        field="clearanceOverride"
        inputMode="decimal"
        isRefused={refusedFields.includes("clearanceOverride")}
        label="Clearance override (mm)"
        onDraftChange={onDraftChange}
        placeholder={settings?.defaultClearance ?? ""}
      />
    </div>
  );
};
