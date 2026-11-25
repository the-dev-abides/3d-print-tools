import type { JSX } from "react";
import { TableCell } from "@/components/ui/table-cell";

interface EffectiveValueCellProps {
  // True if the value is an override. False if it is the project default.
  readonly isOverride: boolean;
  // The formatted text of the effective value.
  readonly value: string;
}

interface Appearance {
  readonly className: string;
  // The text that a screen reader adds after the value.
  readonly note: string;
  readonly title: string;
}

const defaultAppearance: Appearance = {
  className: "text-right text-muted-foreground tabular-nums",
  note: "",
  title: "Project default",
};

const overrideAppearance: Appearance = {
  className: "text-right font-semibold tabular-nums underline",
  note: " (override)",
  title: "Override",
};

const appearanceOf = (isOverride: boolean): Appearance => {
  if (isOverride) {
    return overrideAppearance;
  }

  return defaultAppearance;
};

/*
 * One cell of the constraints table for an effective wall thickness or an
 * effective clearance.
 * A project default is grey. An override is bold and has a line below it.
 */
export const EffectiveValueCell = ({
  isOverride,
  value,
}: EffectiveValueCellProps): JSX.Element => {
  const { className, note, title } = appearanceOf(isOverride);

  return (
    <TableCell className={className} title={title}>
      {value}
      <span className="sr-only">{note}</span>
    </TableCell>
  );
};
