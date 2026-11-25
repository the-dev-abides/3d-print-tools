import { z } from "zod";

const minTextLength = 1;
const oneWall = 1;
const twoWalls = 2;

// A wall count is permitted if it is 1 or 2.
const wallCountSchema = z.union([z.literal(oneWall), z.literal(twoWalls)]);

/*
 * The schema of one constraint.
 * An override that is not set has no property in the object.
 */
const constraintSchema = z.object({
  clearanceOverride: z.number().nonnegative().optional(),
  id: z.string().min(minTextLength),
  label: z.string().trim().min(minTextLength),
  partSize: z.number().positive(),
  wallCount: wallCountSchema,
  wallThicknessOverride: z.number().nonnegative().optional(),
});

// The wall count that each new constraint starts with.
const newConstraintWallCount = twoWalls;

type Constraint = z.infer<typeof constraintSchema>;

type WallCount = z.infer<typeof wallCountSchema>;

export type { Constraint, WallCount };

export { constraintSchema, newConstraintWallCount };
