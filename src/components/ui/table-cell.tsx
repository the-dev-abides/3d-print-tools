import type { ComponentProps, JSX } from "react";
import { cn } from "@/lib/utils";

export const TableCell = ({
  className,
  ...props
}: Readonly<ComponentProps<"td">>): JSX.Element => (
  <td
    className={cn("p-2 align-middle whitespace-nowrap", className)}
    data-slot="table-cell"
    {...props}
  />
);
