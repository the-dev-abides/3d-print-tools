import { expect, test } from "vitest";

import { addConstraint } from "@/store/operations/add-constraint";
import { changeProjectSetting } from "@/store/operations/change-project-setting";
import { editConstraint } from "@/store/operations/edit-constraint";
import { selectConstraintDraft } from "@/store/selectors/constraint-draft";
import { selectConstraintLines } from "@/store/selectors/constraint-lines";
import { createMemoryStorage } from "@/test-support/memory-storage";
import { createStoreWithProject } from "@/test-support/store-with-project";

import type { AppStore } from "@/store/store";

const length = { label: "Length", partSize: "50", wallCount: 2 } as const;

// Makes a store with one project and one constraint with the given overrides.
const addLengthWith = (
  overrides: Readonly<Record<string, string>>,
): { constraintId: string; projectId: string; store: AppStore } => {
  const { projectId, store } = createStoreWithProject(createMemoryStorage());
  const result = store.dispatch(
    addConstraint(projectId, { ...length, ...overrides }),
  );

  if (!result.added) {
    throw new Error("The store refused the constraint.");
  }

  return { constraintId: result.constraintId, projectId, store };
};

test("the constraint draft of a constraint has the override text and empty text for an override that is not set", () => {
  const { constraintId, projectId, store } = addLengthWith({
    clearanceOverride: "0.5",
  });

  expect(
    selectConstraintDraft(store.getState(), projectId, constraintId),
  ).toEqual({
    clearanceOverride: "0.5",
    label: "Length",
    partSize: "50",
    wallCount: 2,
    wallThicknessOverride: "",
  });
});

test("an edit of the label of a constraint keeps the overrides", () => {
  const { constraintId, projectId, store } = addLengthWith({
    clearanceOverride: "0.5",
    wallThicknessOverride: "1.2",
  });
  const draft = selectConstraintDraft(
    store.getState(),
    projectId,
    constraintId,
  );

  store.dispatch(
    editConstraint(projectId, constraintId, {
      ...length,
      ...draft,
      label: "Depth",
    }),
  );

  expect(selectConstraintLines(store.getState(), projectId)).toMatchObject([
    {
      clearance: "0.5",
      hasClearanceOverride: true,
      hasWallThicknessOverride: true,
      innerSize: "51",
      label: "Depth",
      outerSize: "53.4",
      wallThickness: "1.2",
    },
  ]);
});

test("a constraint with a cleared override follows the project default again", () => {
  const { constraintId, projectId, store } = addLengthWith({
    clearanceOverride: "0.5",
    wallThicknessOverride: "1.2",
  });
  const draft = {
    ...length,
    clearanceOverride: "",
    wallThicknessOverride: "1.2",
  };

  store.dispatch(editConstraint(projectId, constraintId, draft));
  store.dispatch(changeProjectSetting(projectId, "defaultClearance", "0.1"));

  expect(selectConstraintLines(store.getState(), projectId)).toMatchObject([
    {
      clearance: "0.1",
      hasClearanceOverride: false,
      hasWallThicknessOverride: true,
      innerSize: "50.2",
      outerSize: "52.6",
      wallThickness: "1.2",
    },
  ]);
});

test("an edit of a constraint can set an override", () => {
  const { constraintId, projectId, store } = addLengthWith({});
  const draft = { ...length, wallThicknessOverride: "1.2" };

  store.dispatch(editConstraint(projectId, constraintId, draft));

  expect(selectConstraintLines(store.getState(), projectId)).toMatchObject([
    { hasWallThicknessOverride: true, outerSize: "53", wallThickness: "1.2" },
  ]);
});
