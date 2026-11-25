import { expect, test } from "vitest";

import { createProject } from "@/store/operations/create-project";
import { deleteProject } from "@/store/operations/delete-project";
import { redo } from "@/store/operations/redo";
import { restoreDeletedProject } from "@/store/operations/restore-deleted-project";
import { undo } from "@/store/operations/undo";
import { selectCanRestoreProject } from "@/store/selectors/history";
import { selectProjects } from "@/store/selectors/projects";
import { createMemoryStorage } from "@/test-support/memory-storage";
import { createStoreWithConstraints } from "@/test-support/store-with-constraints";

test("a restore gives a deleted project back with all its constraints", () => {
  const { projectId, store } = createStoreWithConstraints(
    createMemoryStorage(),
    ["Length", "Width"],
  );

  store.dispatch(deleteProject(projectId));

  const result = store.dispatch(restoreDeletedProject(projectId));

  expect(result.restored).toBe(true);
  expect(selectProjects(store.getState())).toMatchObject([
    {
      constraints: [{ label: "Length" }, { label: "Width" }],
      id: projectId,
      name: "ESP32 enclosure",
    },
  ]);
});

test("a restore after an undo of the delete does not reverse a different change", () => {
  const { projectId, store } = createStoreWithConstraints(
    createMemoryStorage(),
    ["Length", "Width"],
  );

  store.dispatch(deleteProject(projectId));
  store.dispatch(undo());

  const result = store.dispatch(restoreDeletedProject(projectId));

  expect(result.restored).toBe(false);
  expect(selectProjects(store.getState())).toMatchObject([
    { constraints: [{ label: "Length" }, { label: "Width" }], id: projectId },
  ]);
});

test("a restore after a later change is refused and reverses no change", () => {
  const { projectId, store } = createStoreWithConstraints(
    createMemoryStorage(),
    ["Length"],
  );

  store.dispatch(deleteProject(projectId));
  store.dispatch(createProject("Sensor box"));

  const result = store.dispatch(restoreDeletedProject(projectId));

  expect(result.restored).toBe(false);
  expect(selectProjects(store.getState())).toMatchObject([
    { name: "Sensor box" },
  ]);
});

test("a redo after a restore deletes the project again", () => {
  const { projectId, store } = createStoreWithConstraints(
    createMemoryStorage(),
    ["Length"],
  );

  store.dispatch(deleteProject(projectId));
  store.dispatch(restoreDeletedProject(projectId));
  store.dispatch(redo());

  expect(selectProjects(store.getState())).toEqual([]);
});

test("a delete and its restore are one undo step", () => {
  const { projectId, store } = createStoreWithConstraints(
    createMemoryStorage(),
    ["Length"],
  );

  store.dispatch(deleteProject(projectId));
  store.dispatch(restoreDeletedProject(projectId));
  store.dispatch(undo());

  expect(selectProjects(store.getState())).toMatchObject([
    { constraints: [], id: projectId },
  ]);
});

test("a restore is possible only while the delete is the last change", () => {
  const { projectId, store } = createStoreWithConstraints(
    createMemoryStorage(),
    ["Length"],
  );

  expect(selectCanRestoreProject(store.getState(), projectId)).toBe(false);

  store.dispatch(deleteProject(projectId));

  expect(selectCanRestoreProject(store.getState(), projectId)).toBe(true);

  store.dispatch(undo());

  expect(selectCanRestoreProject(store.getState(), projectId)).toBe(false);

  store.dispatch(redo());

  expect(selectCanRestoreProject(store.getState(), projectId)).toBe(true);
});
