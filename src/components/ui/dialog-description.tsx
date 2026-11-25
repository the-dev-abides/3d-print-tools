import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";

import type { JSX } from "react";
import { cn } from "@/lib/utils";

export const DialogDescription = ({
  className,
  ...props
}: Readonly<DialogPrimitive.Description.Props>): JSX.Element => (
  <DialogPrimitive.Description
    className={cn(
      "text-sm text-muted-foreground *:[a]:underline *:[a]:underline-offset-3 *:[a]:hover:text-foreground",
      className,
    )}
    data-slot="dialog-description"
    {...props}
  />
);
