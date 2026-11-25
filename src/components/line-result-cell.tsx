import type { JSX } from "react";
import { CopyButton } from "@/components/copy-button";
import { TableCell } from "@/components/ui/table-cell";
import { copyTextOfLine } from "@/store/selectors/copy-text";

import type { ConstraintLine } from "@/store/selectors/constraint-lines";
import type { SizeName } from "@/store/selectors/copy-text";

interface LineResultCellProps {
  readonly line: ConstraintLine;
  readonly size: SizeName;
}

const sizeTitles: Readonly<Record<SizeName, string>> = {
  innerSize: "inner size",
  outerSize: "outer size",
};

// One result of a line of the constraints table, with its copy button.
export const LineResultCell = ({
  line,
  size,
}: LineResultCellProps): JSX.Element => (
  <TableCell className="text-right font-medium tabular-nums">
    <span className="mr-1">{line[size]}</span>
    <CopyButton
      label={`Copy the ${sizeTitles[size]} of ${line.label}`}
      text={copyTextOfLine(line, size)}
    />
  </TableCell>
);
