import { useCallback, useState } from "react";
import { useNavigate } from "react-router";

import type { JSX } from "react";
import { NewProjectFormButtons } from "@/components/new-project-form-buttons";
import { NewProjectNameField } from "@/components/new-project-name-field";
import { DialogHeader } from "@/components/ui/dialog-header";
import { DialogTitle } from "@/components/ui/dialog-title";
import { enclosureAddress } from "@/lib/page-addresses";
import { useAppDispatch } from "@/store/hooks";
import { createProject } from "@/store/operations/create-project";

interface NewProjectFormProps {
  readonly onCreated: () => void;
}

/*
 * The form for a new project.
 * A name that is not permitted shows an error and creates no project.
 * After the create operation, the app opens the new project.
 */
export const NewProjectForm = ({
  onCreated,
}: NewProjectFormProps): JSX.Element => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [isRefused, setIsRefused] = useState(false);

  const create = useCallback(async () => {
    const result = dispatch(createProject(name));

    if (!result.created) {
      setIsRefused(true);

      return;
    }

    onCreated();
    await navigate(enclosureAddress(result.projectId));
  }, [dispatch, name, navigate, onCreated]);

  return (
    <form action={create} className="grid gap-4">
      <DialogHeader>
        <DialogTitle>New project</DialogTitle>
      </DialogHeader>
      <NewProjectNameField
        isRefused={isRefused}
        name={name}
        onNameChange={setName}
      />
      <NewProjectFormButtons />
    </form>
  );
};
