import type { ComponentProps, JSX } from "react";
import { cn } from "@/lib/utils";

export const DialogHeader = ({
  className,
  ...props
}: Readonly<ComponentProps<"div">>): JSX.Element => (
  <div
    className={cn("flex flex-col gap-2", className)}
    data-slot="dialog-header"
    {...props}
  />
);
