import { z } from "zod";

import { constraintSchema, newConstraintWallCount } from "@/store/constraint";

import type { Constraint } from "@/store/constraint";

/*
 * A constraint draft is the input of the constraint dialog before a Save.
 * Each length is the text that the user typed.
 * An override with no text or with empty text is an override that is not set.
 */
interface ConstraintDraft {
  readonly clearanceOverride?: string;
  readonly label: string;
  readonly partSize: string;
  readonly wallCount: number;
  readonly wallThicknessOverride?: string;
}

// The name of one field of a constraint draft.
type ConstraintDraftField = keyof ConstraintDraft;

// The data of a constraint that a draft supplies. A draft has no identifier.
type ConstraintValues = Omit<Constraint, "id">;

// The result of the check of a constraint draft.
type ConstraintDraftCheck =
  | {
      readonly permitted: false;
      readonly refusedFields: readonly ConstraintDraftField[];
    }
  | { readonly permitted: true; readonly values: ConstraintValues };

// The draft that the dialog for a new constraint starts with.
const newConstraintDraft: ConstraintDraft = {
  clearanceOverride: "",
  label: "",
  partSize: "",
  wallCount: newConstraintWallCount,
  wallThicknessOverride: "",
};

/*
 * Changes typed text into a number.
 * Text that is not a number becomes "not a number".
 * The schema of the field refuses "not a number".
 */
const typedNumberSchema = z.string().transform(Number);

const draftSchema = z.object({
  clearanceOverride: typedNumberSchema
    .pipe(constraintSchema.shape.clearanceOverride.unwrap())
    .optional(),
  label: constraintSchema.shape.label,
  partSize: typedNumberSchema.pipe(constraintSchema.shape.partSize),
  wallCount: constraintSchema.shape.wallCount,
  wallThicknessOverride: typedNumberSchema
    .pipe(constraintSchema.shape.wallThicknessOverride.unwrap())
    .optional(),
});

const hasText = ([, value]: readonly [string, number | string]): boolean =>
  String(value).trim() !== "";

/*
 * Gives the fields of a constraint draft that have text.
 * A field with no text has no value. Thus an empty override field gives a
 * constraint with no override. Each other field must have a value.
 */
const fieldsWithText = (draft: ConstraintDraft): Record<string, unknown> =>
  Object.fromEntries(Object.entries(draft).filter(hasText));

// The first item of the path of an issue is the name of the field.
const firstIndex = 0;

const draftFields = new Set<unknown>(Object.keys(draftSchema.shape));

const isDraftField = (key: unknown): key is ConstraintDraftField =>
  draftFields.has(key);

/*
 * Examines a constraint draft.
 * A permitted draft gives the data of the constraint.
 * A draft that is not permitted gives each field that has a bad value.
 */
const checkConstraintDraft = (draft: ConstraintDraft): ConstraintDraftCheck => {
  const result = draftSchema.safeParse(fieldsWithText(draft));

  if (result.success) {
    return { permitted: true, values: result.data };
  }

  const refusedFields = result.error.issues
    .map((issue) => issue.path.at(firstIndex))
    .filter(isDraftField);

  return { permitted: false, refusedFields: [...new Set(refusedFields)] };
};

export type { ConstraintDraft, ConstraintDraftCheck, ConstraintDraftField };

export { checkConstraintDraft, newConstraintDraft };
