import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";

import type { JSX } from "react";

export const Dialog = (
  props: Readonly<DialogPrimitive.Root.Props>,
): JSX.Element => <DialogPrimitive.Root data-slot="dialog" {...props} />;
