import { createSelector } from "@reduxjs/toolkit";

import {
  formatLength,
  formatTypedLength,
} from "@/store/calculation/format-length";
import { calculateSizes } from "@/store/calculation/sizes";
import { selectProject } from "@/store/selectors/projects";

import type { Constraint, WallCount } from "@/store/constraint";
import type { Project } from "@/store/project";

/*
 * One line of the constraints table.
 * Each length is formatted text. The shown number and the copied number are
 * this text.
 * The wall thickness and the clearance are the effective values. Each one has
 * a flag that is true if the value is an override.
 */
interface ConstraintLine {
  readonly clearance: string;
  readonly hasClearanceOverride: boolean;
  readonly hasWallThicknessOverride: boolean;
  readonly id: string;
  readonly innerSize: string;
  readonly label: string;
  readonly outerSize: string;
  readonly partSize: string;
  readonly wallCount: WallCount;
  readonly wallThickness: string;
}

const noLines: readonly ConstraintLine[] = [];

const toConstraintLine = (
  project: Project,
  constraint: Constraint,
): ConstraintLine => {
  const sizes = calculateSizes(project, constraint);

  return {
    clearance: formatTypedLength(sizes.clearance),
    hasClearanceOverride: typeof constraint.clearanceOverride === "number",
    hasWallThicknessOverride:
      typeof constraint.wallThicknessOverride === "number",
    id: constraint.id,
    innerSize: formatLength(sizes.innerSize, project.decimalPlaces),
    label: constraint.label,
    outerSize: formatLength(sizes.outerSize, project.decimalPlaces),
    partSize: formatTypedLength(constraint.partSize),
    wallCount: constraint.wallCount,
    wallThickness: formatTypedLength(sizes.wallThickness),
  };
};

/*
 * Gives one line for each constraint of a project, in the sequence in which
 * the user added the constraints.
 * A project that does not exist gives no lines.
 */
const selectConstraintLines = createSelector(
  [selectProject],
  (project): readonly ConstraintLine[] => {
    if (!project) {
      return noLines;
    }

    return project.constraints.map((constraint) =>
      toConstraintLine(project, constraint),
    );
  },
);

export type { ConstraintLine };

export { selectConstraintLines };
