import type { JSX } from "react";
import { Button } from "@/components/ui/button";
import { DialogClose } from "@/components/ui/dialog-close";
import { DialogFooter } from "@/components/ui/dialog-footer";

// The Cancel button and the Create button of the form for a new project.
export const NewProjectFormButtons = (): JSX.Element => (
  <DialogFooter>
    <DialogClose render={<Button variant="outline" />}>Cancel</DialogClose>
    <Button type="submit">Create</Button>
  </DialogFooter>
);
