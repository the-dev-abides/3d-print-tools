import type { Constraint } from "@/store/constraint";
import type { Project } from "@/store/project";

// The data of a constraint that the calculation uses.
type CalculationInput = Pick<
  Constraint,
  "clearanceOverride" | "partSize" | "wallCount" | "wallThicknessOverride"
>;

// The settings of a project that the calculation uses.
type CalculationSettings = Pick<
  Project,
  "defaultClearance" | "defaultWallThickness"
>;

// The effective values and the results of one constraint, not rounded.
interface Sizes {
  readonly clearance: number;
  readonly innerSize: number;
  readonly outerSize: number;
  readonly wallThickness: number;
}

/*
 * Calculates the inner size and the outer size of one constraint.
 * An effective value is the override, or the project default if the
 * constraint has no override.
 */
const calculateSizes = (
  settings: CalculationSettings,
  input: CalculationInput,
): Sizes => {
  const clearance = input.clearanceOverride ?? settings.defaultClearance;
  const wallThickness =
    input.wallThicknessOverride ?? settings.defaultWallThickness;
  const innerSize = input.partSize + input.wallCount * clearance;
  const outerSize = innerSize + input.wallCount * wallThickness;

  return { clearance, innerSize, outerSize, wallThickness };
};

export type { CalculationInput, Sizes };

export { calculateSizes };
