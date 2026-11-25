import { expect, test } from "vitest";

import { deleteConstraint } from "@/store/operations/delete-constraint";
import { editConstraint } from "@/store/operations/edit-constraint";
import { redo } from "@/store/operations/redo";
import { undo } from "@/store/operations/undo";
import { selectConstraintLines } from "@/store/selectors/constraint-lines";
import { createAppStore } from "@/store/store";
import { createMemoryStorage } from "@/test-support/memory-storage";
import { createStoreWithConstraints } from "@/test-support/store-with-constraints";

import type { AppStore } from "@/store/store";

const allLabels = ["Length", "Width", "Height"];
const widthEdit = { label: "Depth", partSize: "30", wallCount: 1 } as const;

// Gives the label of each constraint of the project, in sequence.
const labelsOf = (store: AppStore, projectId: string): string[] =>
  selectConstraintLines(store.getState(), projectId).map((line) => line.label);

test("an undo restores a deleted constraint at its previous position", () => {
  const { constraintIds, projectId, store } = createStoreWithConstraints(
    createMemoryStorage(),
    allLabels,
  );
  const [, widthId = ""] = constraintIds;

  store.dispatch(deleteConstraint(projectId, widthId));
  store.dispatch(undo());

  expect(labelsOf(store, projectId)).toEqual(["Length", "Width", "Height"]);
  expect(selectConstraintLines(store.getState(), projectId)).toMatchObject([
    { label: "Length" },
    { id: widthId, innerSize: "50.6", outerSize: "54.6" },
    { label: "Height" },
  ]);
});

test("a redo deletes the constraint again after an undo", () => {
  const { constraintIds, projectId, store } = createStoreWithConstraints(
    createMemoryStorage(),
    allLabels,
  );
  const [, widthId = ""] = constraintIds;

  store.dispatch(deleteConstraint(projectId, widthId));
  store.dispatch(undo());
  store.dispatch(redo());

  expect(labelsOf(store, projectId)).toEqual(["Length", "Height"]);
});

test("a delete of a constraint is one undo step", () => {
  const { constraintIds, projectId, store } = createStoreWithConstraints(
    createMemoryStorage(),
    allLabels,
  );
  const [lengthId = "", widthId = ""] = constraintIds;

  store.dispatch(deleteConstraint(projectId, lengthId));
  store.dispatch(deleteConstraint(projectId, widthId));
  store.dispatch(undo());

  expect(labelsOf(store, projectId)).toEqual(["Width", "Height"]);
});

test("a reload shows the restored constraint after the undo of a delete", () => {
  const storage = createMemoryStorage();
  const { constraintIds, projectId, store } = createStoreWithConstraints(
    storage,
    allLabels,
  );
  const [lengthId = ""] = constraintIds;

  store.dispatch(deleteConstraint(projectId, lengthId));
  store.dispatch(undo());

  expect(labelsOf(createAppStore(storage), projectId)).toEqual([
    "Length",
    "Width",
    "Height",
  ]);
});

test("an undo gives an edited constraint its previous values", () => {
  const { constraintIds, projectId, store } = createStoreWithConstraints(
    createMemoryStorage(),
    allLabels,
  );
  const [, widthId = ""] = constraintIds;

  store.dispatch(editConstraint(projectId, widthId, widthEdit));
  store.dispatch(undo());

  expect(selectConstraintLines(store.getState(), projectId)).toMatchObject([
    { label: "Length" },
    { innerSize: "50.6", label: "Width", partSize: "50", wallCount: 2 },
    { label: "Height" },
  ]);
});

test("a redo applies the edit of a constraint again after an undo", () => {
  const { constraintIds, projectId, store } = createStoreWithConstraints(
    createMemoryStorage(),
    allLabels,
  );
  const [, widthId = ""] = constraintIds;

  store.dispatch(editConstraint(projectId, widthId, widthEdit));
  store.dispatch(undo());
  store.dispatch(redo());

  expect(selectConstraintLines(store.getState(), projectId)).toMatchObject([
    { label: "Length" },
    { innerSize: "30.3", label: "Depth", outerSize: "32.3", partSize: "30" },
    { label: "Height" },
  ]);
});

test("an edit that is refused is not an undo step", () => {
  const { constraintIds, projectId, store } = createStoreWithConstraints(
    createMemoryStorage(),
    allLabels,
  );
  const [, widthId = ""] = constraintIds;

  store.dispatch(editConstraint(projectId, widthId, widthEdit));
  store.dispatch(
    editConstraint(projectId, widthId, { ...widthEdit, partSize: "0" }),
  );
  store.dispatch(undo());

  expect(labelsOf(store, projectId)).toEqual(["Length", "Width", "Height"]);
});

test("a delete that is refused is not an undo step", () => {
  const { projectId, store } = createStoreWithConstraints(
    createMemoryStorage(),
    allLabels,
  );

  store.dispatch(deleteConstraint(projectId, "no-constraint"));
  store.dispatch(undo());

  expect(labelsOf(store, projectId)).toEqual(["Length", "Width"]);
});
