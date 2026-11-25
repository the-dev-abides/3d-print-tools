import type { ComponentProps, JSX } from "react";
import { cn } from "@/lib/utils";

export const TableBody = ({
  className,
  ...props
}: Readonly<ComponentProps<"tbody">>): JSX.Element => (
  <tbody
    className={cn("[&_tr:last-child]:border-0", className)}
    data-slot="table-body"
    {...props}
  />
);
