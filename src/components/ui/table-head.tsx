import type { ComponentProps, JSX } from "react";
import { cn } from "@/lib/utils";

export const TableHead = ({
  className,
  ...props
}: Readonly<ComponentProps<"th">>): JSX.Element => (
  <th
    className={cn(
      "h-10 px-2 text-left align-middle font-medium whitespace-nowrap text-foreground",
      className,
    )}
    data-slot="table-head"
    {...props}
  />
);
