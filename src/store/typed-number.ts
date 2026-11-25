import { z } from "zod";

/*
 * A plain decimal number: digits, with one decimal point at most.
 * Examples of permitted text: "50", "0.3", ".5", and "2.".
 * A sign, an exponent such as "1e0", and a different notation such as "0x2"
 * are not permitted. No permitted value is below 0, so a sign is not
 * necessary.
 */
const plainDecimalNumber = /^(?:\d+\.?\d*|\.\d+)$/u;

/*
 * Changes typed text into a number.
 * The spaces at the ends of the text are removed.
 * Text that is not a plain decimal number is refused. Thus empty text is
 * also refused.
 * This is the one schema for a number that the user types. The schema of
 * each field adds its permitted values with `pipe`.
 */
export const typedNumberSchema = z
  .string()
  .trim()
  .regex(plainDecimalNumber)
  .transform(Number);
