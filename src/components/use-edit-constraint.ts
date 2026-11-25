import { useCallback, useState } from "react";

import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { deleteConstraint } from "@/store/operations/delete-constraint";
import { editConstraint } from "@/store/operations/edit-constraint";
import { selectConstraintDraft } from "@/store/selectors/constraint-draft";

import type { ConstraintDraft } from "@/store/constraint-draft";

interface EditConstraintState {
  // The current values of the constraint. A deleted constraint has no draft.
  readonly draft: ConstraintDraft | undefined;
  readonly handleDelete: () => void;
  readonly handleOpen: () => void;
  // Saves the draft in the store. The result is false for a refused draft.
  readonly handleSave: (draft: ConstraintDraft) => boolean;
  readonly isOpen: boolean;
  readonly handleOpenChange: (isOpen: boolean) => void;
}

/*
 * The state of the edit dialog of one constraint.
 * The open state is view state. The constraint changes only at a Save or at
 * a Delete.
 */
export const useEditConstraint = (
  projectId: string,
  constraintId: string,
): EditConstraintState => {
  const dispatch = useAppDispatch();
  const [isOpen, setIsOpen] = useState(false);
  const draft = useAppSelector((state) =>
    selectConstraintDraft(state, projectId, constraintId),
  );

  const handleOpen = useCallback(() => {
    setIsOpen(true);
  }, []);

  const handleSave = useCallback(
    (changedDraft: ConstraintDraft) =>
      dispatch(editConstraint(projectId, constraintId, changedDraft)).edited,
    [constraintId, dispatch, projectId],
  );

  const handleDelete = useCallback(() => {
    setIsOpen(false);
    dispatch(deleteConstraint(projectId, constraintId));
  }, [constraintId, dispatch, projectId]);

  return {
    draft,
    handleDelete,
    handleOpen,
    handleOpenChange: setIsOpen,
    handleSave,
    isOpen,
  };
};
