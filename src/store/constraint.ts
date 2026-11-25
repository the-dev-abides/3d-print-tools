import { z } from "zod";

const minTextLength = 1;
const oneWall = 1;
const twoWalls = 2;

/*
 * The schema of one constraint.
 * An override that is not set has no property in the object.
 */
export const constraintSchema = z.object({
  clearanceOverride: z.number().nonnegative().optional(),
  id: z.string().min(minTextLength),
  label: z.string().trim().min(minTextLength),
  partSize: z.number().positive(),
  wallCount: z.union([z.literal(oneWall), z.literal(twoWalls)]),
  wallThicknessOverride: z.number().nonnegative().optional(),
});

export type Constraint = z.infer<typeof constraintSchema>;
