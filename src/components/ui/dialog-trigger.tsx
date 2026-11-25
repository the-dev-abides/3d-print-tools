import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";

import type { JSX } from "react";

export const DialogTrigger = (
  props: Readonly<DialogPrimitive.Trigger.Props>,
): JSX.Element => (
  <DialogPrimitive.Trigger data-slot="dialog-trigger" {...props} />
);
