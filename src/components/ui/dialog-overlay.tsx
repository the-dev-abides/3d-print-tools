import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";

import type { JSX } from "react";
import { cn } from "@/lib/utils";

export const DialogOverlay = ({
  className,
  ...props
}: Readonly<DialogPrimitive.Backdrop.Props>): JSX.Element => (
  <DialogPrimitive.Backdrop
    className={cn(
      "fixed inset-0 isolate z-50 bg-black/10 duration-100 supports-backdrop-filter:backdrop-blur-xs data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0",
      className,
    )}
    data-slot="dialog-overlay"
    {...props}
  />
);
