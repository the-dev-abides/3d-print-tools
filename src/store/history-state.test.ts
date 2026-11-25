import { expect, test } from "vitest";

import { addConstraint } from "@/store/operations/add-constraint";
import { createProject } from "@/store/operations/create-project";
import { redo } from "@/store/operations/redo";
import { undo } from "@/store/operations/undo";
import { selectConstraintLines } from "@/store/selectors/constraint-lines";
import { selectCanRedo, selectCanUndo } from "@/store/selectors/history";
import { createAppStore } from "@/store/store";
import { createMemoryStorage } from "@/test-support/memory-storage";
import { createStoreWithProject } from "@/test-support/store-with-project";

const length = { label: "Length", partSize: "50", wallCount: 2 } as const;
const width = { label: "Width", partSize: "30", wallCount: 2 } as const;

test("an undo is possible only after a change", () => {
  const store = createAppStore(createMemoryStorage());

  expect(selectCanUndo(store.getState())).toBe(false);

  store.dispatch(createProject("ESP32 enclosure"));

  expect(selectCanUndo(store.getState())).toBe(true);

  store.dispatch(undo());

  expect(selectCanUndo(store.getState())).toBe(false);
});

test("a redo is possible only after an undo", () => {
  const store = createAppStore(createMemoryStorage());

  store.dispatch(createProject("ESP32 enclosure"));

  expect(selectCanRedo(store.getState())).toBe(false);

  store.dispatch(undo());

  expect(selectCanRedo(store.getState())).toBe(true);

  store.dispatch(redo());

  expect(selectCanRedo(store.getState())).toBe(false);
});

test("a new change after an undo clears the redo history", () => {
  const { projectId, store } = createStoreWithProject(createMemoryStorage());

  store.dispatch(addConstraint(projectId, length));
  store.dispatch(undo());
  store.dispatch(addConstraint(projectId, width));

  expect(selectCanRedo(store.getState())).toBe(false);

  store.dispatch(redo());

  expect(selectConstraintLines(store.getState(), projectId)).toMatchObject([
    { label: "Width" },
  ]);
});

test("the undo history and the redo history are empty after a reload", () => {
  const storage = createMemoryStorage();
  const { projectId, store } = createStoreWithProject(storage);

  store.dispatch(addConstraint(projectId, length));
  store.dispatch(addConstraint(projectId, width));
  store.dispatch(undo());

  const storeAfterReload = createAppStore(storage);

  expect(selectCanUndo(storeAfterReload.getState())).toBe(false);
  expect(selectCanRedo(storeAfterReload.getState())).toBe(false);
});
