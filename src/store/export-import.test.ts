import { expect, test } from "vitest";

import { importProject } from "@/store/operations/import-project";
import { selectConstraintLines } from "@/store/selectors/constraint-lines";
import { selectProjectFile } from "@/store/selectors/project-file";
import { selectProjects } from "@/store/selectors/projects";
import { createAppStore } from "@/store/store";
import { createMemoryStorage } from "@/test-support/memory-storage";
import { exportProject, withFieldValue } from "@/test-support/project-file";
import { createStoreWithExportProject } from "@/test-support/store-with-export-project";
import { createStoreWithProject } from "@/test-support/store-with-project";

import type { AppStore } from "@/store/store";

// A part size that is different from each part size of the test project.
const smallerPartSize = 20;

// Imports the text into the store and gives the identifier of the new project.
const importInto = (store: AppStore, text: string): string => {
  const result = store.dispatch(importProject(text));

  if (!result.imported) {
    throw new Error("The store refused the project file.");
  }

  return result.projectId;
};

// Removes the identifiers, which are different in an imported project.
const withoutIds = (
  lines: readonly object[],
): readonly Record<string, unknown>[] =>
  lines.map((line) => ({ ...line, id: "" }));

test("an imported project has the settings, the constraints, and the results of the exported project", () => {
  const { projectId, store } = createStoreWithExportProject(
    createMemoryStorage(),
  );
  const otherStore = createAppStore(createMemoryStorage());

  const importedId = importInto(otherStore, exportProject(store, projectId));

  const [exported] = selectProjects(store.getState());

  expect(selectProjects(otherStore.getState())).toMatchObject([
    {
      decimalPlaces: exported?.decimalPlaces,
      defaultClearance: exported?.defaultClearance,
      defaultWallThickness: exported?.defaultWallThickness,
    },
  ]);
  expect(
    withoutIds(selectConstraintLines(otherStore.getState(), importedId)),
  ).toEqual(withoutIds(selectConstraintLines(store.getState(), projectId)));
  expect(
    selectConstraintLines(otherStore.getState(), importedId),
  ).toMatchObject([
    { innerSize: "50.6", label: "Length", outerSize: "54.6" },
    { innerSize: "12.8", label: "Bump-out", outerSize: "14.8" },
  ]);
});

test("an import adds a new project with a new identifier and keeps the exported project", () => {
  const { projectId, store } = createStoreWithExportProject(
    createMemoryStorage(),
  );

  const importedId = importInto(store, exportProject(store, projectId));

  expect(importedId).not.toBe(projectId);
  expect(selectProjects(store.getState())).toMatchObject([
    { id: projectId, name: "ESP32 enclosure" },
    { id: importedId, name: "ESP32 enclosure (imported)" },
  ]);
});

test("each import of the same project file adds one more project", () => {
  const { projectId, store } = createStoreWithExportProject(
    createMemoryStorage(),
  );
  const text = exportProject(store, projectId);

  const firstId = importInto(store, text);
  const secondId = importInto(store, text);

  const ids = selectProjects(store.getState()).map((project) => project.id);

  expect(ids).toEqual([projectId, firstId, secondId]);
  expect(new Set(ids).size).toBe(ids.length);
});

test("the project file has the project name in its file name", () => {
  const { projectId, store } = createStoreWithProject(createMemoryStorage());

  expect(selectProjectFile(store.getState(), projectId)).toMatchObject({
    fileName: "ESP32 enclosure.json",
  });
});

test("a project that does not exist has no project file", () => {
  const { store } = createStoreWithProject(createMemoryStorage());

  expect(selectProjectFile(store.getState(), "no-project")).toBeNull();
});

test("an imported project is there after a reload", () => {
  const storage = createMemoryStorage();
  const { projectId, store } = createStoreWithExportProject(storage);

  const importedId = importInto(store, exportProject(store, projectId));

  const storeAfterReload = createAppStore(storage);

  expect(selectProjects(storeAfterReload.getState())).toEqual(
    selectProjects(store.getState()),
  );
  expect(
    selectConstraintLines(storeAfterReload.getState(), importedId),
  ).toMatchObject([{ label: "Length" }, { label: "Bump-out" }]);
});

test("a project file with a changed permitted value gives a project with that value", () => {
  const { projectId, store } = createStoreWithExportProject(
    createMemoryStorage(),
  );
  const text = withFieldValue(
    exportProject(store, projectId),
    "partSize",
    smallerPartSize,
  );

  const importedId = importInto(store, text);

  expect(selectConstraintLines(store.getState(), importedId)).toMatchObject([
    { innerSize: "20.6", outerSize: "24.6" },
    { innerSize: "20.3", outerSize: "22.3" },
  ]);
});
