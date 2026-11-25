import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";

import type { JSX } from "react";

export const DialogClose = (
  props: Readonly<DialogPrimitive.Close.Props>,
): JSX.Element => <DialogPrimitive.Close data-slot="dialog-close" {...props} />;
