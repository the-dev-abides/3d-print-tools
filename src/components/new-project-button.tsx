import { useCallback, useState } from "react";
import { useNavigate } from "react-router";

import type { JSX } from "react";
import { ProjectNameDialog } from "@/components/project-name-dialog";
import { Button } from "@/components/ui/button";
import { enclosureAddress } from "@/lib/page-addresses";
import { useAppDispatch } from "@/store/hooks";
import { createProject } from "@/store/operations/create-project";

/*
 * The button that opens the dialog for a new project.
 * After the create operation, the app opens the new project.
 */
export const NewProjectButton = (): JSX.Element => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const handleClick = useCallback(() => {
    setIsOpen(true);
  }, []);

  const handleSave = useCallback(
    async (name: string) => {
      const result = dispatch(createProject(name));

      if (result.created) {
        await navigate(enclosureAddress(result.projectId));
      }

      return result.created;
    },
    [dispatch, navigate],
  );

  return (
    <>
      <Button onClick={handleClick}>New project</Button>
      <ProjectNameDialog
        initialName=""
        isOpen={isOpen}
        onOpenChange={setIsOpen}
        onSave={handleSave}
        saveLabel="Create"
        title="New project"
      />
    </>
  );
};
