import type { ConstraintLine } from "@/store/selectors/constraint-lines";
import type { DraftSizes } from "@/store/selectors/draft-sizes";

// The name of a result that the user can copy.
type SizeName = "innerSize" | "outerSize";

const noCopyText = "";

/*
 * Gives the text that a copy button of a line of the constraints table
 * copies. It is the shown number. It has no unit.
 */
const copyTextOfLine = (line: ConstraintLine, size: SizeName): string =>
  line[size];

/*
 * Gives the text that a copy button of the constraint dialog copies.
 * It is the shown number. It has no unit.
 * A constraint draft that is not permitted gives empty text.
 */
const copyTextOfDraftSizes = (sizes: DraftSizes, size: SizeName): string => {
  if (!sizes.permitted) {
    return noCopyText;
  }

  return sizes[size];
};

export type { SizeName };

export { copyTextOfDraftSizes, copyTextOfLine };
