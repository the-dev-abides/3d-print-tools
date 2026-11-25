import type { ComponentProps, JSX } from "react";
import { cn } from "@/lib/utils";

/*
 * The generated component had a `showCloseButton` prop. It is not here. Put
 * a `DialogClose` in the footer for a close button.
 */
export const DialogFooter = ({
  className,
  ...props
}: Readonly<ComponentProps<"div">>): JSX.Element => (
  <div
    className={cn(
      "-mx-4 -mb-4 flex flex-col-reverse gap-2 rounded-b-xl border-t bg-muted/50 p-4 sm:flex-row sm:justify-end",
      className,
    )}
    data-slot="dialog-footer"
    {...props}
  />
);
