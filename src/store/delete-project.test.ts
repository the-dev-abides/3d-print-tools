import { expect, test } from "vitest";

import { createProject } from "@/store/operations/create-project";
import { deleteProject } from "@/store/operations/delete-project";
import { undo } from "@/store/operations/undo";
import { selectProjects } from "@/store/selectors/projects";
import { createAppStore } from "@/store/store";
import { createMemoryStorage } from "@/test-support/memory-storage";
import { createStoreWithProject } from "@/test-support/store-with-project";

import type { AppStore } from "@/store/store";

// Gives the name of each project, in sequence.
const namesOf = (store: AppStore): string[] =>
  selectProjects(store.getState()).map((project) => project.name);

test("a delete removes the project and keeps the other projects", () => {
  const { projectId, store } = createStoreWithProject(createMemoryStorage());

  store.dispatch(createProject("Sensor box"));

  const result = store.dispatch(deleteProject(projectId));

  expect(result.deleted).toBe(true);
  expect(namesOf(store)).toEqual(["Sensor box"]);
});

test("a delete of the only project gives a store with no projects", () => {
  const { projectId, store } = createStoreWithProject(createMemoryStorage());

  store.dispatch(deleteProject(projectId));

  expect(namesOf(store)).toEqual([]);
});

test("a delete of a project that does not exist is refused", () => {
  const { store } = createStoreWithProject(createMemoryStorage());

  const result = store.dispatch(deleteProject("no-project"));

  expect(result.deleted).toBe(false);
  expect(namesOf(store)).toEqual(["ESP32 enclosure"]);
});

test("a deleted project is not there after a reload", () => {
  const storage = createMemoryStorage();
  const { projectId, store } = createStoreWithProject(storage);

  store.dispatch(createProject("Sensor box"));
  store.dispatch(deleteProject(projectId));

  expect(namesOf(createAppStore(storage))).toEqual(["Sensor box"]);
});

test("an undo restores a deleted project at its previous position", () => {
  const { projectId, store } = createStoreWithProject(createMemoryStorage());

  store.dispatch(createProject("Sensor box"));
  store.dispatch(deleteProject(projectId));
  store.dispatch(undo());

  expect(namesOf(store)).toEqual(["ESP32 enclosure", "Sensor box"]);
});

test("a reload shows the restored project after the undo of a delete", () => {
  const storage = createMemoryStorage();
  const { projectId, store } = createStoreWithProject(storage);

  store.dispatch(deleteProject(projectId));
  store.dispatch(undo());

  expect(namesOf(createAppStore(storage))).toEqual(["ESP32 enclosure"]);
});
