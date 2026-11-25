import type { JSX } from "react";
import { TableHead } from "@/components/ui/table-head";
import { TableHeader } from "@/components/ui/table-header";
import { TableRow } from "@/components/ui/table-row";

// The column names of the constraints table. All lengths are in millimeters.
export const ConstraintsTableHeader = (): JSX.Element => (
  <TableHeader>
    <TableRow>
      <TableHead>Label</TableHead>
      <TableHead className="text-right">Part size</TableHead>
      <TableHead className="text-right">Wall count</TableHead>
      <TableHead className="text-right">Wall thickness</TableHead>
      <TableHead className="text-right">Clearance</TableHead>
      <TableHead className="text-right">Inner size</TableHead>
      <TableHead className="text-right">Outer size</TableHead>
      <TableHead aria-label="Edit" />
    </TableRow>
  </TableHeader>
);
