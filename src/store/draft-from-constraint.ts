import { formatTypedLength } from "@/store/calculation/format-length";

import type { Constraint } from "@/store/constraint";
import type { ConstraintDraft } from "@/store/constraint-draft";

/*
 * Gives the text of an override.
 * An override that is not set gives empty text.
 */
const overrideText = (override?: number): string => {
  if (typeof override === "number") {
    return formatTypedLength(override);
  }

  return "";
};

/*
 * Makes the constraint draft that the edit dialog starts with.
 * Each length becomes text with all the digits that the user typed.
 * This is the one function that changes a constraint into a draft. Add each
 * new field of the draft here.
 */
export const draftFromConstraint = (
  constraint: Constraint,
): ConstraintDraft => ({
  clearanceOverride: overrideText(constraint.clearanceOverride),
  label: constraint.label,
  partSize: formatTypedLength(constraint.partSize),
  wallCount: constraint.wallCount,
  wallThicknessOverride: overrideText(constraint.wallThicknessOverride),
});
