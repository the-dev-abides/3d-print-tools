import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";

import type { JSX } from "react";
import { DialogCloseButton } from "@/components/ui/dialog-close-button";
import { DialogOverlay } from "@/components/ui/dialog-overlay";
import { DialogPortal } from "@/components/ui/dialog-portal";
import { cn } from "@/lib/utils";

type DialogContentProps = Readonly<
  DialogPrimitive.Popup.Props & { readonly showCloseButton?: boolean }
>;

export const DialogContent = ({
  className,
  children,
  showCloseButton = true,
  ...props
}: DialogContentProps): JSX.Element => (
  <DialogPortal>
    <DialogOverlay />
    <DialogPrimitive.Popup
      className={cn(
        "fixed top-1/2 left-1/2 z-50 grid w-full max-w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 gap-4 rounded-xl bg-popover p-4 text-sm text-popover-foreground ring-1 ring-foreground/10 duration-100 outline-none sm:max-w-sm data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95",
        className,
      )}
      data-slot="dialog-content"
      {...props}
    >
      {children}
      <DialogCloseButton shown={showCloseButton} />
    </DialogPrimitive.Popup>
  </DialogPortal>
);
