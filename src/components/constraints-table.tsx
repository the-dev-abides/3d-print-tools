import type { JSX } from "react";
import { ConstraintsTableHeader } from "@/components/constraints-table-header";
import { ConstraintsTableLine } from "@/components/constraints-table-line";
import { Table } from "@/components/ui/table";
import { TableBody } from "@/components/ui/table-body";
import { useLineSelection } from "@/components/use-line-selection";
import { useAppSelector } from "@/store/hooks";
import { selectConstraintLines } from "@/store/selectors/constraint-lines";

interface ConstraintsTableProps {
  readonly projectId: string;
}

const noLines = 0;

/*
 * The read-only table of the constraints of one project.
 * It has one line for each constraint, in the sequence in which the user
 * added the constraints. The user can select one line. The Edit button of
 * a line opens the constraint in the constraint dialog.
 */
export const ConstraintsTable = ({
  projectId,
}: ConstraintsTableProps): JSX.Element => {
  const lines = useAppSelector((state) =>
    selectConstraintLines(state, projectId),
  );
  const { selectedLineId, toggleLine } = useLineSelection();

  if (lines.length === noLines) {
    return (
      <p className="text-muted-foreground">This project has no constraints.</p>
    );
  }

  return (
    <Table>
      <ConstraintsTableHeader />
      <TableBody>
        {lines.map((line) => (
          <ConstraintsTableLine
            isSelected={line.id === selectedLineId}
            key={line.id}
            line={line}
            onToggle={toggleLine}
            projectId={projectId}
          />
        ))}
      </TableBody>
    </Table>
  );
};
