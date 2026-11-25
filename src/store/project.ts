import { z } from "zod";

import { constraintSchema } from "@/store/constraint";

const minTextLength = 1;
const minDecimalPlaces = 0;
const maxDecimalPlaces = 4;

// A project name is permitted if it is not empty without the end spaces.
const projectNameSchema = z.string().trim().min(minTextLength);

const projectSchema = z.object({
  constraints: z.array(constraintSchema),
  decimalPlaces: z.int().min(minDecimalPlaces).max(maxDecimalPlaces),
  defaultClearance: z.number().nonnegative(),
  defaultWallThickness: z.number().nonnegative(),
  id: z.string().min(minTextLength),
  name: projectNameSchema,
});

/*
 * The settings that each new project starts with.
 * All lengths are in millimeters.
 */
const newProjectSettings = {
  decimalPlaces: 2,
  defaultClearance: 0.3,
  defaultWallThickness: 2,
} as const;

export type Project = z.infer<typeof projectSchema>;

export { newProjectSettings, projectNameSchema, projectSchema };
