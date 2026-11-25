import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";

import type { JSX } from "react";

export const DialogPortal = (
  props: Readonly<DialogPrimitive.Portal.Props>,
): JSX.Element => (
  <DialogPrimitive.Portal data-slot="dialog-portal" {...props} />
);
