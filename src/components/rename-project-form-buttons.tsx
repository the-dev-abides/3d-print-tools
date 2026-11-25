import type { JSX } from "react";
import { Button } from "@/components/ui/button";
import { DialogClose } from "@/components/ui/dialog-close";
import { DialogFooter } from "@/components/ui/dialog-footer";

// The Cancel button and the Save button of the form for a project name.
export const RenameProjectFormButtons = (): JSX.Element => (
  <DialogFooter>
    <DialogClose render={<Button variant="outline" />}>Cancel</DialogClose>
    <Button type="submit">Save</Button>
  </DialogFooter>
);
