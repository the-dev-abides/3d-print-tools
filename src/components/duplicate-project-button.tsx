import { useCallback } from "react";
import { useNavigate } from "react-router";

import type { JSX } from "react";
import { Button } from "@/components/ui/button";
import { enclosureAddress } from "@/lib/page-addresses";
import { useAppDispatch } from "@/store/hooks";
import { duplicateProject } from "@/store/operations/duplicate-project";

interface DuplicateProjectButtonProps {
  readonly projectId: string;
}

/*
 * The button that duplicates the open project.
 * After the duplicate operation, the app opens the duplicate.
 * The button is in a form, because a form action can wait for the change of
 * the page address.
 */
export const DuplicateProjectButton = ({
  projectId,
}: DuplicateProjectButtonProps): JSX.Element => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const duplicate = useCallback(async () => {
    const result = dispatch(duplicateProject(projectId));

    if (result.duplicated) {
      await navigate(enclosureAddress(result.projectId));
    }
  }, [dispatch, navigate, projectId]);

  return (
    <form action={duplicate}>
      <Button type="submit" variant="outline">
        Duplicate
      </Button>
    </form>
  );
};
