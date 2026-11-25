import { useCallback, useState } from "react";

import type { JSX } from "react";
import { NewProjectDialog } from "@/components/new-project-dialog";
import { Button } from "@/components/ui/button";

// The button that opens the dialog for a new project.
export const NewProjectButton = (): JSX.Element => {
  const [isOpen, setIsOpen] = useState(false);

  const handleClick = useCallback(() => {
    setIsOpen(true);
  }, []);

  return (
    <>
      <Button onClick={handleClick}>New project</Button>
      <NewProjectDialog isOpen={isOpen} onOpenChange={setIsOpen} />
    </>
  );
};
