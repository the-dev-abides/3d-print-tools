import { expect, test } from "vitest";

import { deleteConstraint } from "@/store/operations/delete-constraint";
import { selectConstraintLines } from "@/store/selectors/constraint-lines";
import { createAppStore } from "@/store/store";
import { createMemoryStorage } from "@/test-support/memory-storage";
import { createStoreWithConstraints } from "@/test-support/store-with-constraints";

test("a delete removes the constraint and keeps the other constraints in their sequence", () => {
  const { constraintIds, projectId, store } = createStoreWithConstraints(
    createMemoryStorage(),
    ["Length", "Width", "Height"],
  );
  const [, widthId = ""] = constraintIds;

  const result = store.dispatch(deleteConstraint(projectId, widthId));

  expect(result.deleted).toBe(true);
  expect(
    selectConstraintLines(store.getState(), projectId).map(
      (line) => line.label,
    ),
  ).toEqual(["Length", "Height"]);
});

test("a delete of a constraint that does not exist is refused", () => {
  const { projectId, store } = createStoreWithConstraints(
    createMemoryStorage(),
    ["Length"],
  );

  const result = store.dispatch(deleteConstraint(projectId, "no-constraint"));

  expect(result.deleted).toBe(false);
  expect(selectConstraintLines(store.getState(), projectId)).toMatchObject([
    { label: "Length" },
  ]);
});

test("a delete of a constraint in a project that does not exist is refused", () => {
  const { constraintIds, projectId, store } = createStoreWithConstraints(
    createMemoryStorage(),
    ["Length"],
  );
  const [lengthId = ""] = constraintIds;

  const result = store.dispatch(deleteConstraint("no-project", lengthId));

  expect(result.deleted).toBe(false);
  expect(selectConstraintLines(store.getState(), projectId)).toMatchObject([
    { label: "Length" },
  ]);
});

test("a deleted constraint is not there after a reload", () => {
  const storage = createMemoryStorage();
  const { constraintIds, projectId, store } = createStoreWithConstraints(
    storage,
    ["Length", "Width"],
  );
  const [lengthId = ""] = constraintIds;

  store.dispatch(deleteConstraint(projectId, lengthId));

  const labelsAfterReload = selectConstraintLines(
    createAppStore(storage).getState(),
    projectId,
  ).map((line) => line.label);

  expect(labelsAfterReload).toEqual(["Width"]);
});
