import { useCallback, useState } from "react";

import type { JSX } from "react";
import { ConstraintDialog } from "@/components/constraint-dialog";
import { Button } from "@/components/ui/button";
import { newConstraintDraft } from "@/store/constraint-draft";
import { useAppDispatch } from "@/store/hooks";
import { addConstraint } from "@/store/operations/add-constraint";

import type { ConstraintDraft } from "@/store/constraint-draft";

interface AddConstraintButtonProps {
  readonly projectId: string;
}

// The button that opens the constraint dialog for a new constraint.
export const AddConstraintButton = ({
  projectId,
}: AddConstraintButtonProps): JSX.Element => {
  const dispatch = useAppDispatch();
  const [isOpen, setIsOpen] = useState(false);

  const handleClick = useCallback(() => {
    setIsOpen(true);
  }, []);

  const handleSave = useCallback(
    (draft: ConstraintDraft) => dispatch(addConstraint(projectId, draft)).added,
    [dispatch, projectId],
  );

  return (
    <>
      <Button onClick={handleClick}>Add</Button>
      <ConstraintDialog
        canAddAnother
        initialDraft={newConstraintDraft}
        isOpen={isOpen}
        onDelete={null}
        onOpenChange={setIsOpen}
        onSave={handleSave}
        projectId={projectId}
        title="Add a constraint"
      />
    </>
  );
};
