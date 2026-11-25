import { z } from "zod";

/*
 * Changes JSON text into a value.
 * Text that is not JSON is not valid.
 */
export const jsonTextSchema = z.string().transform((text, context): unknown => {
  try {
    return JSON.parse(text);
  } catch {
    context.addIssue({ code: "custom", message: "The text is not JSON." });

    return z.NEVER;
  }
});
