import type { JSX } from "react";
import { EffectiveValueCell } from "@/components/effective-value-cell";
import { EditConstraintButton } from "@/components/edit-constraint-button";
import { LineResultCell } from "@/components/line-result-cell";
import { SelectLineButton } from "@/components/select-line-button";
import { TableCell } from "@/components/ui/table-cell";
import { TableRow } from "@/components/ui/table-row";

import type { ConstraintLine } from "@/store/selectors/constraint-lines";

interface ConstraintsTableLineProps {
  readonly isSelected: boolean;
  readonly line: ConstraintLine;
  readonly onToggle: (lineId: string) => void;
  readonly projectId: string;
}

const numberCell = "text-right tabular-nums";

/*
 * The line below the pointer has a weak highlight. The selected line has a
 * strong highlight and a bar at its left edge.
 * The select button covers the full line. The last two classes put each
 * other control of the line above the select button, so a click on that
 * control does not change the selection.
 */
const lineStyle =
  "relative hover:bg-foreground/8 data-[selected=true]:bg-foreground/20 data-[selected=true]:hover:bg-foreground/20 data-[selected=true]:[&>td:first-child]:shadow-[inset_4px_0_0_var(--primary)] [&_:is(a,button,input):not([data-select-line])]:relative [&_:is(a,button,input):not([data-select-line])]:z-10";

// One line of the constraints table. It shows one constraint.
export const ConstraintsTableLine = ({
  isSelected,
  line,
  onToggle,
  projectId,
}: ConstraintsTableLineProps): JSX.Element => (
  <TableRow className={lineStyle} data-selected={isSelected}>
    <TableCell>
      <SelectLineButton
        isSelected={isSelected}
        label={line.label}
        lineId={line.id}
        onToggle={onToggle}
      />
    </TableCell>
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
    <LineResultCell line={line} size="innerSize" />
    <LineResultCell line={line} size="outerSize" />
    <TableCell className="text-right">
      <EditConstraintButton constraintId={line.id} projectId={projectId} />
    </TableCell>
  </TableRow>
);
