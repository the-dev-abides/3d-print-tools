import { expect, test } from "vitest";

import { addConstraint } from "@/store/operations/add-constraint";
import { editConstraint } from "@/store/operations/edit-constraint";
import { selectConstraintDraft } from "@/store/selectors/constraint-draft";
import { selectConstraintLines } from "@/store/selectors/constraint-lines";
import { createAppStore } from "@/store/store";
import { createMemoryStorage } from "@/test-support/memory-storage";
import { createStoreWithConstraints } from "@/test-support/store-with-constraints";
import { createStoreWithProject } from "@/test-support/store-with-project";

test("an edit changes the label, the part size, and the wall count of a constraint", () => {
  const { constraintIds, projectId, store } = createStoreWithConstraints(
    createMemoryStorage(),
    ["Length"],
  );
  const [lengthId = ""] = constraintIds;
  const draft = { label: "Bump-out", partSize: "12.5", wallCount: 1 };

  const result = store.dispatch(editConstraint(projectId, lengthId, draft));

  expect(result.edited).toBe(true);
  expect(selectConstraintLines(store.getState(), projectId)).toMatchObject([
    {
      id: lengthId,
      innerSize: "12.8",
      label: "Bump-out",
      outerSize: "14.8",
      partSize: "12.5",
      wallCount: 1,
    },
  ]);
});

test("a changed constraint keeps its position in the sequence of the constraints", () => {
  const { constraintIds, projectId, store } = createStoreWithConstraints(
    createMemoryStorage(),
    ["Length", "Width", "Height"],
  );
  const [, widthId = ""] = constraintIds;
  const draft = { label: "Depth", partSize: "70", wallCount: 2 };

  store.dispatch(editConstraint(projectId, widthId, draft));

  expect(selectConstraintLines(store.getState(), projectId)).toMatchObject([
    { label: "Length", partSize: "50" },
    { label: "Depth", partSize: "70" },
    { label: "Height", partSize: "50" },
  ]);
});

test.each([
  ["a label that is empty", { label: "   ", partSize: "70", wallCount: 1 }],
  ["a part size of 0", { label: "Depth", partSize: "0", wallCount: 1 }],
  ["a part size below 0", { label: "Depth", partSize: "-5", wallCount: 1 }],
  ["an empty part size", { label: "Depth", partSize: "", wallCount: 1 }],
  ["a part size of text", { label: "Depth", partSize: "long", wallCount: 1 }],
  ["a wall count of 0", { label: "Depth", partSize: "70", wallCount: 0 }],
  ["a wall count of 3", { label: "Depth", partSize: "70", wallCount: 3 }],
])("an edit with %s is refused", (_name, draft) => {
  const { constraintIds, projectId, store } = createStoreWithConstraints(
    createMemoryStorage(),
    ["Length"],
  );
  const [lengthId = ""] = constraintIds;

  const result = store.dispatch(editConstraint(projectId, lengthId, draft));

  expect(result.edited).toBe(false);
  expect(selectConstraintLines(store.getState(), projectId)).toMatchObject([
    { innerSize: "50.6", label: "Length", partSize: "50", wallCount: 2 },
  ]);
});

test("an edit of a constraint that does not exist is refused", () => {
  const { projectId, store } = createStoreWithConstraints(
    createMemoryStorage(),
    ["Length"],
  );
  const draft = { label: "Depth", partSize: "70", wallCount: 1 };

  const result = store.dispatch(
    editConstraint(projectId, "no-constraint", draft),
  );

  expect(result.edited).toBe(false);
  expect(selectConstraintLines(store.getState(), projectId)).toMatchObject([
    { label: "Length", partSize: "50" },
  ]);
});

test("an edit of a constraint in a project that does not exist is refused", () => {
  const { constraintIds, projectId, store } = createStoreWithConstraints(
    createMemoryStorage(),
    ["Length"],
  );
  const [lengthId = ""] = constraintIds;
  const draft = { label: "Depth", partSize: "70", wallCount: 1 };

  const result = store.dispatch(editConstraint("no-project", lengthId, draft));

  expect(result.edited).toBe(false);
  expect(selectConstraintLines(store.getState(), projectId)).toMatchObject([
    { label: "Length", partSize: "50" },
  ]);
});

test("a changed constraint label loses the spaces at its ends", () => {
  const { constraintIds, projectId, store } = createStoreWithConstraints(
    createMemoryStorage(),
    ["Length"],
  );
  const [lengthId = ""] = constraintIds;
  const draft = { label: "  Depth ", partSize: "50", wallCount: 2 };

  store.dispatch(editConstraint(projectId, lengthId, draft));

  expect(selectConstraintLines(store.getState(), projectId)).toMatchObject([
    { label: "Depth" },
  ]);
});

test("a changed constraint is there after a reload", () => {
  const storage = createMemoryStorage();
  const { constraintIds, projectId, store } = createStoreWithConstraints(
    storage,
    ["Length", "Width"],
  );
  const [lengthId = ""] = constraintIds;
  const draft = { label: "Bump-out", partSize: "12.5", wallCount: 1 };

  store.dispatch(editConstraint(projectId, lengthId, draft));

  const linesAfterReload = selectConstraintLines(
    createAppStore(storage).getState(),
    projectId,
  );

  expect(linesAfterReload).toEqual(
    selectConstraintLines(store.getState(), projectId),
  );
  expect(linesAfterReload).toMatchObject([
    { innerSize: "12.8", label: "Bump-out", outerSize: "14.8" },
    { innerSize: "50.6", label: "Width", outerSize: "54.6" },
  ]);
});

test("the constraint draft of a constraint has the values that the user typed", () => {
  const { projectId, store } = createStoreWithProject(createMemoryStorage());
  const draft = { label: "Bump-out", partSize: "12.5", wallCount: 1 };
  const result = store.dispatch(addConstraint(projectId, draft));

  if (!result.added) {
    throw new Error("The store refused the constraint.");
  }

  expect(
    selectConstraintDraft(store.getState(), projectId, result.constraintId),
  ).toMatchObject(draft);
});

test("an edit with the constraint draft of a constraint changes no value", () => {
  const { constraintIds, projectId, store } = createStoreWithConstraints(
    createMemoryStorage(),
    ["Length"],
  );
  const [lengthId = ""] = constraintIds;
  const linesBefore = selectConstraintLines(store.getState(), projectId);
  const draft = selectConstraintDraft(store.getState(), projectId, lengthId);

  if (!draft) {
    throw new Error("The constraint has no constraint draft.");
  }

  const result = store.dispatch(editConstraint(projectId, lengthId, draft));

  expect(result.edited).toBe(true);
  expect(selectConstraintLines(store.getState(), projectId)).toEqual(
    linesBefore,
  );
});

test("a constraint that does not exist has no constraint draft", () => {
  const { projectId, store } = createStoreWithProject(createMemoryStorage());

  expect(
    selectConstraintDraft(store.getState(), projectId, "no-constraint"),
  ).toBeUndefined();
});
