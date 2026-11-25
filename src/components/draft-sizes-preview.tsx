import type { JSX } from "react";
import { SizeResult } from "@/components/size-result";
import { copyTextOfDraftSizes } from "@/store/selectors/copy-text";

import type { DraftSizes } from "@/store/selectors/draft-sizes";

interface DraftSizesPreviewProps {
  readonly sizes: DraftSizes;
}

interface ShownSizes {
  readonly innerSize: string;
  readonly outerSize: string;
}

const noResult: ShownSizes = { innerSize: "", outerSize: "" };

const shownSizesOf = (sizes: DraftSizes): ShownSizes => {
  if (!sizes.permitted) {
    return noResult;
  }

  return sizes;
};

/*
 * The inner size and the outer size of the constraint draft in large text.
 * A draft that is not permitted shows no result.
 */
export const DraftSizesPreview = ({
  sizes,
}: DraftSizesPreviewProps): JSX.Element => {
  const { innerSize, outerSize } = shownSizesOf(sizes);

  return (
    <div className="grid grid-cols-2 gap-4 rounded-lg bg-muted/50 p-3">
      <SizeResult
        copyLabel="Copy the inner size"
        copyText={copyTextOfDraftSizes(sizes, "innerSize")}
        name="Inner size"
        size={innerSize}
      />
      <SizeResult
        copyLabel="Copy the outer size"
        copyText={copyTextOfDraftSizes(sizes, "outerSize")}
        name="Outer size"
        size={outerSize}
      />
    </div>
  );
};
