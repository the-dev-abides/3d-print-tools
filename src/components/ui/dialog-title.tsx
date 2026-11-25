import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";

import type { JSX } from "react";
import { cn } from "@/lib/utils";

export const DialogTitle = ({
  className,
  ...props
}: Readonly<DialogPrimitive.Title.Props>): JSX.Element => (
  <DialogPrimitive.Title
    className={cn("font-heading text-base leading-none font-medium", className)}
    data-slot="dialog-title"
    {...props}
  />
);
