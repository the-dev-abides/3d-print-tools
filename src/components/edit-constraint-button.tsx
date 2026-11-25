import type { JSX } from "react";
import { ConstraintDialog } from "@/components/constraint-dialog";
import { Button } from "@/components/ui/button";
import { useEditConstraint } from "@/components/use-edit-constraint";

interface EditConstraintButtonProps {
  readonly constraintId: string;
  readonly projectId: string;
}

/*
 * The button that opens one constraint in the constraint dialog.
 * The dialog starts with the current values of the constraint.
 * Save applies the changes. Delete removes the constraint.
 */
export const EditConstraintButton = ({
  constraintId,
  projectId,
}: EditConstraintButtonProps): JSX.Element | null => {
  const edit = useEditConstraint(projectId, constraintId);

  if (!edit.draft) {
    return null;
  }

  return (
    <>
      <Button
        aria-label={`Edit ${edit.draft.label}`}
        onClick={edit.handleOpen}
        size="sm"
        variant="outline"
      >
        Edit
      </Button>
      <ConstraintDialog
        canAddAnother={false}
        initialDraft={edit.draft}
        isOpen={edit.isOpen}
        onDelete={edit.handleDelete}
        onOpenChange={edit.handleOpenChange}
        onSave={edit.handleSave}
        projectId={projectId}
        title="Edit the constraint"
      />
    </>
  );
};
