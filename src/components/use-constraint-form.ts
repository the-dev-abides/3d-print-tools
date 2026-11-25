import { useCallback, useRef, useState } from "react";

import type { RefObject, SubmitEvent } from "react";
import { useAppSelector } from "@/store/hooks";
import { selectDraftSizes } from "@/store/selectors/draft-sizes";

import type {
  ConstraintDraft,
  ConstraintDraftField,
} from "@/store/constraint-draft";
import type { DraftSizes } from "@/store/selectors/draft-sizes";

interface ConstraintFormOptions {
  // The draft that the form starts with.
  readonly initialDraft: ConstraintDraft;
  readonly onClose: () => void;
  // Saves the draft in the store. The result is false for a refused draft.
  readonly onSave: (draft: ConstraintDraft) => boolean;
  readonly projectId: string;
}

interface ConstraintFormState {
  readonly draft: ConstraintDraft;
  readonly handleDraftChange: (draft: ConstraintDraft) => void;
  readonly handleSaveAndAddAnother: () => void;
  /*
   * Saves the draft. Then it closes the dialog if the store accepted the
   * draft.
   * The form has this submit handler and no form action. After a form
   * action, React resets each field of the form. Then the wall count switch
   * does not show the wall count of the draft.
   */
  readonly handleSubmit: (event: SubmitEvent<HTMLFormElement>) => void;
  readonly labelRef: RefObject<HTMLInputElement | null>;
  readonly refusedFields: readonly ConstraintDraftField[];
  readonly sizes: DraftSizes;
}

const noFields: readonly ConstraintDraftField[] = [];

// Gives the fields that show an error. There are none before the first Save.
const shownRefusedFields = (
  isSaveRefused: boolean,
  sizes: DraftSizes,
): readonly ConstraintDraftField[] => {
  if (!isSaveRefused || sizes.permitted) {
    return noFields;
  }

  return sizes.refusedFields;
};

/*
 * The state of the constraint dialog.
 * The constraint draft is view state. It goes into the store only at a Save.
 */
export const useConstraintForm = ({
  initialDraft,
  onClose,
  onSave,
  projectId,
}: ConstraintFormOptions): ConstraintFormState => {
  const [draft, setDraft] = useState(initialDraft);
  const [isSaveRefused, setIsSaveRefused] = useState(false);
  const labelRef = useRef<HTMLInputElement>(null);
  const sizes = useAppSelector((state) =>
    selectDraftSizes(state, projectId, draft),
  );

  const saveDraft = useCallback((): boolean => {
    const isSaved = onSave(draft);

    setIsSaveRefused(!isSaved);

    return isSaved;
  }, [draft, onSave]);

  const handleSubmit = useCallback(
    (event: SubmitEvent<HTMLFormElement>) => {
      event.preventDefault();

      if (saveDraft()) {
        onClose();
      }
    },
    [onClose, saveDraft],
  );

  const handleSaveAndAddAnother = useCallback(() => {
    if (saveDraft()) {
      setDraft(initialDraft);
    }

    labelRef.current?.focus();
  }, [initialDraft, saveDraft]);

  return {
    draft,
    handleDraftChange: setDraft,
    handleSaveAndAddAnother,
    handleSubmit,
    labelRef,
    refusedFields: shownRefusedFields(isSaveRefused, sizes),
    sizes,
  };
};
