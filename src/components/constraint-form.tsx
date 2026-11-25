import type { JSX } from "react";
import { ConstraintFields } from "@/components/constraint-fields";
import { ConstraintFormButtons } from "@/components/constraint-form-buttons";
import { DraftSizesPreview } from "@/components/draft-sizes-preview";
import { OverrideFields } from "@/components/override-fields";
import { DialogHeader } from "@/components/ui/dialog-header";
import { DialogTitle } from "@/components/ui/dialog-title";
import { useConstraintForm } from "@/components/use-constraint-form";

import type { ConstraintDraft } from "@/store/constraint-draft";

interface ConstraintFormProps {
  // The form shows the "Save and add another" button if this is true.
  readonly canAddAnother: boolean;
  // The draft that the form starts with.
  readonly initialDraft: ConstraintDraft;
  readonly onClose: () => void;
  // Deletes the constraint. The dialog for a new constraint supplies null.
  readonly onDelete: (() => void) | null;
  // Saves the draft in the store. The result is false for a refused draft.
  readonly onSave: (draft: ConstraintDraft) => boolean;
  readonly projectId: string;
  readonly title: string;
}

/*
 * The form of the constraint dialog.
 * The form does the add and the edit of a constraint. `initialDraft` and
 * `onSave` make the difference.
 * A draft that is not permitted shows an error, and Save does nothing.
 */
export const ConstraintForm = ({
  canAddAnother,
  onDelete,
  title,
  ...options
}: ConstraintFormProps): JSX.Element => {
  const form = useConstraintForm(options);

  return (
    <form className="grid gap-4" onSubmit={form.handleSubmit}>
      <DialogHeader>
        <DialogTitle>{title}</DialogTitle>
      </DialogHeader>
      <ConstraintFields
        draft={form.draft}
        labelRef={form.labelRef}
        onDraftChange={form.handleDraftChange}
        refusedFields={form.refusedFields}
      />
      <OverrideFields
        draft={form.draft}
        onDraftChange={form.handleDraftChange}
        projectId={options.projectId}
        refusedFields={form.refusedFields}
      />
      <DraftSizesPreview sizes={form.sizes} />
      <ConstraintFormButtons
        canAddAnother={canAddAnother}
        onDelete={onDelete}
        onSaveAndAddAnother={form.handleSaveAndAddAnother}
      />
    </form>
  );
};

export type { ConstraintFormProps };
