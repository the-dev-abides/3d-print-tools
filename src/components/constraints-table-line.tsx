import type { JSX } from "react";
import { EffectiveValueCell } from "@/components/effective-value-cell";
import { EditConstraintButton } from "@/components/edit-constraint-button";
import { TableCell } from "@/components/ui/table-cell";
import { TableRow } from "@/components/ui/table-row";

import type { ConstraintLine } from "@/store/selectors/constraint-lines";

interface ConstraintsTableLineProps {
  readonly line: ConstraintLine;
  readonly projectId: string;
}

const numberCell = "text-right tabular-nums";
const resultCell = "text-right font-medium tabular-nums";

// One line of the constraints table. It shows one constraint.
export const ConstraintsTableLine = ({
  line,
  projectId,
}: ConstraintsTableLineProps): JSX.Element => (
  <TableRow>
    <TableCell>{line.label}</TableCell>
    <TableCell className={numberCell}>{line.partSize}</TableCell>
    <TableCell className={numberCell}>{line.wallCount}</TableCell>
    <EffectiveValueCell
      isOverride={line.hasWallThicknessOverride}
      value={line.wallThickness}
    />
    <EffectiveValueCell
      isOverride={line.hasClearanceOverride}
      value={line.clearance}
    />
    <TableCell className={resultCell}>{line.innerSize}</TableCell>
    <TableCell className={resultCell}>{line.outerSize}</TableCell>
    <TableCell className="text-right">
      <EditConstraintButton constraintId={line.id} projectId={projectId} />
    </TableCell>
  </TableRow>
);
