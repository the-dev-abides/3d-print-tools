import { expect, test } from "vitest";

import { deleteProject } from "@/store/operations/delete-project";
import { duplicateProject } from "@/store/operations/duplicate-project";
import { redo } from "@/store/operations/redo";
import { renameProject } from "@/store/operations/rename-project";
import { undo } from "@/store/operations/undo";
import { selectProjects } from "@/store/selectors/projects";
import { createMemoryStorage } from "@/test-support/memory-storage";
import { createStoreWithConstraints } from "@/test-support/store-with-constraints";

import type { AppStore } from "@/store/store";

// Gives the name of each project, in sequence.
const namesOf = (store: AppStore): string[] =>
  selectProjects(store.getState()).map((project) => project.name);

// Makes a store with one project that has 2 constraints.
const createStore = (): { projectId: string; store: AppStore } =>
  createStoreWithConstraints(createMemoryStorage(), ["Length", "Width"]);

test("an undo restores a deleted project with all its constraints", () => {
  const { projectId, store } = createStore();

  store.dispatch(deleteProject(projectId));
  store.dispatch(undo());

  expect(selectProjects(store.getState())).toMatchObject([
    {
      constraints: [
        { label: "Length", partSize: 50, wallCount: 2 },
        { label: "Width", partSize: 50, wallCount: 2 },
      ],
      id: projectId,
      name: "ESP32 enclosure",
    },
  ]);
});

test("a redo deletes the project again after an undo", () => {
  const { projectId, store } = createStore();

  store.dispatch(deleteProject(projectId));
  store.dispatch(undo());
  store.dispatch(redo());

  expect(namesOf(store)).toEqual([]);
});

test("a delete of a project is one undo step", () => {
  const { projectId, store } = createStore();

  store.dispatch(renameProject(projectId, "Sensor box"));
  store.dispatch(deleteProject(projectId));
  store.dispatch(undo());

  expect(namesOf(store)).toEqual(["Sensor box"]);
});

test("an undo gives a renamed project its previous name", () => {
  const { projectId, store } = createStore();

  store.dispatch(renameProject(projectId, "Sensor box"));
  store.dispatch(renameProject(projectId, "Relay box"));
  store.dispatch(undo());

  expect(namesOf(store)).toEqual(["Sensor box"]);
});

test("an undo removes a duplicate and keeps the original project", () => {
  const { projectId, store } = createStore();

  store.dispatch(renameProject(projectId, "Sensor box"));
  store.dispatch(duplicateProject(projectId));
  store.dispatch(undo());

  expect(namesOf(store)).toEqual(["Sensor box"]);
});

test("a redo makes the duplicate again after an undo", () => {
  const { projectId, store } = createStore();

  store.dispatch(duplicateProject(projectId));
  store.dispatch(undo());
  store.dispatch(redo());

  expect(selectProjects(store.getState())).toMatchObject([
    { id: projectId },
    { name: "ESP32 enclosure (copy)" },
  ]);
});

test("a rename that is refused is not an undo step", () => {
  const { projectId, store } = createStore();

  store.dispatch(renameProject(projectId, "Sensor box"));
  store.dispatch(renameProject(projectId, " "));
  store.dispatch(undo());

  expect(namesOf(store)).toEqual(["ESP32 enclosure"]);
});

test("a delete of a project that is refused is not an undo step", () => {
  const { projectId, store } = createStore();

  store.dispatch(renameProject(projectId, "Sensor box"));
  store.dispatch(deleteProject("no-project"));
  store.dispatch(undo());

  expect(namesOf(store)).toEqual(["ESP32 enclosure"]);
});
