import { expect, test } from "vitest";

import { renameProject } from "@/store/operations/rename-project";
import { selectProjects } from "@/store/selectors/projects";
import { createAppStore } from "@/store/store";
import { createMemoryStorage } from "@/test-support/memory-storage";
import { createStoreWithConstraints } from "@/test-support/store-with-constraints";
import { createStoreWithProject } from "@/test-support/store-with-project";

test("a rename gives the project its new name", () => {
  const { projectId, store } = createStoreWithProject(createMemoryStorage());

  const result = store.dispatch(renameProject(projectId, "Sensor box"));

  expect(result.renamed).toBe(true);
  expect(selectProjects(store.getState())).toMatchObject([
    { id: projectId, name: "Sensor box" },
  ]);
});

test("a rename to a name that is empty is refused", () => {
  const { projectId, store } = createStoreWithProject(createMemoryStorage());

  const result = store.dispatch(renameProject(projectId, "   "));

  expect(result.renamed).toBe(false);
  expect(selectProjects(store.getState())).toMatchObject([
    { name: "ESP32 enclosure" },
  ]);
});

test("a rename of a project that does not exist is refused", () => {
  const { store } = createStoreWithProject(createMemoryStorage());

  const result = store.dispatch(renameProject("no-project", "Sensor box"));

  expect(result.renamed).toBe(false);
  expect(selectProjects(store.getState())).toMatchObject([
    { name: "ESP32 enclosure" },
  ]);
});

test("a new project name loses the spaces at its ends", () => {
  const { projectId, store } = createStoreWithProject(createMemoryStorage());

  store.dispatch(renameProject(projectId, "  Sensor box "));

  expect(selectProjects(store.getState())).toMatchObject([
    { name: "Sensor box" },
  ]);
});

test("a rename keeps the settings and the constraints of the project", () => {
  const { projectId, store } = createStoreWithConstraints(
    createMemoryStorage(),
    ["Length", "Width"],
  );

  store.dispatch(renameProject(projectId, "Sensor box"));

  expect(selectProjects(store.getState())).toMatchObject([
    {
      constraints: [{ label: "Length" }, { label: "Width" }],
      decimalPlaces: 2,
      defaultClearance: 0.3,
      defaultWallThickness: 2,
    },
  ]);
});

test("the new project name is there after a reload", () => {
  const storage = createMemoryStorage();
  const { projectId, store } = createStoreWithProject(storage);

  store.dispatch(renameProject(projectId, "Sensor box"));

  expect(selectProjects(createAppStore(storage).getState())).toMatchObject([
    { id: projectId, name: "Sensor box" },
  ]);
});
