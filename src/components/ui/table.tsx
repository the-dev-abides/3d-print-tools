import type { ComponentProps, JSX } from "react";
import { cn } from "@/lib/utils";

/*
 * The generated code had all the table parts in one file. Here, each part
 * is in its own file.
 */
export const Table = ({
  className,
  ...props
}: Readonly<ComponentProps<"table">>): JSX.Element => (
  <div className="relative w-full overflow-x-auto" data-slot="table-container">
    <table
      className={cn("w-full caption-bottom text-sm", className)}
      data-slot="table"
      {...props}
    />
  </div>
);
