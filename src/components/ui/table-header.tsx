import type { ComponentProps, JSX } from "react";
import { cn } from "@/lib/utils";

export const TableHeader = ({
  className,
  ...props
}: Readonly<ComponentProps<"thead">>): JSX.Element => (
  <thead
    className={cn("[&_tr]:border-b", className)}
    data-slot="table-header"
    {...props}
  />
);
