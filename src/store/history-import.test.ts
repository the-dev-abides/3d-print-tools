import { expect, test } from "vitest";

import { importProject } from "@/store/operations/import-project";
import { redo } from "@/store/operations/redo";
import { undo } from "@/store/operations/undo";
import { selectCanUndo } from "@/store/selectors/history";
import { selectProjects } from "@/store/selectors/projects";
import { createAppStore } from "@/store/store";
import { createMemoryStorage } from "@/test-support/memory-storage";
import { exportProject } from "@/test-support/project-file";
import { createStoreWithExportProject } from "@/test-support/store-with-export-project";

// Gives the text of the project file of a project with two constraints.
const createProjectFileText = (): string => {
  const { projectId, store } = createStoreWithExportProject(
    createMemoryStorage(),
  );

  return exportProject(store, projectId);
};

test("an import is one undo step", () => {
  const { projectId, store } = createStoreWithExportProject(
    createMemoryStorage(),
  );
  const projectsBefore = selectProjects(store.getState());

  store.dispatch(importProject(exportProject(store, projectId)));
  store.dispatch(undo());

  expect(selectProjects(store.getState())).toEqual(projectsBefore);
});

test("one undo removes an imported project together with its constraints", () => {
  const store = createAppStore(createMemoryStorage());

  store.dispatch(importProject(createProjectFileText()));
  store.dispatch(undo());

  expect(selectProjects(store.getState())).toEqual([]);
  expect(selectCanUndo(store.getState())).toBe(false);
});

test("a redo restores an imported project with its constraints", () => {
  const store = createAppStore(createMemoryStorage());
  const result = store.dispatch(importProject(createProjectFileText()));
  const projectsAfterImport = selectProjects(store.getState());

  store.dispatch(undo());
  store.dispatch(redo());

  expect(result.imported).toBe(true);
  expect(selectProjects(store.getState())).toEqual(projectsAfterImport);
  expect(selectProjects(store.getState())).toMatchObject([
    { constraints: [{ label: "Length" }, { label: "Bump-out" }] },
  ]);
});

test("a refused import is not an undo step", () => {
  const store = createAppStore(createMemoryStorage());

  store.dispatch(importProject("{ this is not JSON"));

  expect(selectCanUndo(store.getState())).toBe(false);
});
