import { useCallback, useState } from "react";

import type { JSX } from "react";
import { RenameProjectDialog } from "@/components/rename-project-dialog";
import { Button } from "@/components/ui/button";

import type { Project } from "@/store/project";

interface RenameProjectButtonProps {
  readonly project: Project;
}

// The button that opens the dialog for a new name of the open project.
export const RenameProjectButton = ({
  project,
}: RenameProjectButtonProps): JSX.Element => {
  const [isOpen, setIsOpen] = useState(false);

  const handleClick = useCallback(() => {
    setIsOpen(true);
  }, []);

  return (
    <>
      <Button onClick={handleClick} variant="outline">
        Rename
      </Button>
      <RenameProjectDialog
        isOpen={isOpen}
        onOpenChange={setIsOpen}
        project={project}
      />
    </>
  );
};
