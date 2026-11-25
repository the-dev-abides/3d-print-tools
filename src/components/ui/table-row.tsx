import type { ComponentProps, JSX } from "react";
import { cn } from "@/lib/utils";

/*
 * The generated component had a highlight below the pointer and a highlight
 * for a selected line. They are not here. A component that uses this one
 * adds its highlights with `className`.
 */
export const TableRow = ({
  className,
  ...props
}: Readonly<ComponentProps<"tr">>): JSX.Element => (
  <tr
    className={cn("border-b transition-colors", className)}
    data-slot="table-row"
    {...props}
  />
);
