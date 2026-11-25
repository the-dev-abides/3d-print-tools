import { expect, test } from "vitest";

import { changeProjectSetting } from "@/store/operations/change-project-setting";
import { importProject } from "@/store/operations/import-project";
import { selectConstraintLines } from "@/store/selectors/constraint-lines";
import { selectProjectSettings } from "@/store/selectors/project-settings";
import { selectProjects } from "@/store/selectors/projects";
import { createAppStore } from "@/store/store";
import { createMemoryStorage } from "@/test-support/memory-storage";
import { withFieldValue } from "@/test-support/project-file";
import { createProjectFileWithOverrides } from "@/test-support/project-file-with-overrides";

import type { AppStore } from "@/store/store";

interface ImportedProject {
  readonly projectId: string;
  readonly store: AppStore;
}

// Imports the project file into a store that has no projects.
const importIntoNewStore = (): ImportedProject => {
  const store = createAppStore(createMemoryStorage());
  const result = store.dispatch(
    importProject(createProjectFileWithOverrides()),
  );

  if (!result.imported) {
    throw new Error("The store refused the project file.");
  }

  return { projectId: result.projectId, store };
};

test("an export followed by an import keeps the project settings", () => {
  const { projectId, store } = importIntoNewStore();

  expect(selectProjectSettings(store.getState(), projectId)).toEqual({
    decimalPlaces: "3",
    defaultClearance: "0.25",
    defaultWallThickness: "3",
  });
});

test("an export followed by an import keeps the overrides and the results of each constraint", () => {
  const { projectId, store } = importIntoNewStore();

  expect(selectConstraintLines(store.getState(), projectId)).toMatchObject([
    {
      clearance: "0.25",
      innerSize: "50.5",
      label: "Length",
      outerSize: "56.5",
      wallThickness: "3",
    },
    {
      clearance: "0.1",
      innerSize: "30.2",
      label: "Lid",
      outerSize: "32.6",
      wallThickness: "1.2",
    },
    {
      clearance: "0.15",
      innerSize: "12.495",
      label: "Bump-out",
      outerSize: "15.495",
      wallThickness: "3",
    },
  ]);
});

test("in an imported project, only a constraint without an override follows a new project default", () => {
  const { projectId, store } = importIntoNewStore();

  store.dispatch(changeProjectSetting(projectId, "defaultWallThickness", "2"));
  store.dispatch(changeProjectSetting(projectId, "defaultClearance", "0.4"));

  expect(selectConstraintLines(store.getState(), projectId)).toMatchObject([
    { clearance: "0.4", innerSize: "50.8", outerSize: "54.8" },
    { clearance: "0.1", innerSize: "30.2", outerSize: "32.6" },
    { clearance: "0.15", innerSize: "12.495", outerSize: "14.495" },
  ]);
});

test.each([
  {
    field: "clearanceOverride",
    name: "a clearance override below 0",
    value: -1,
  },
  {
    field: "clearanceOverride",
    name: "a clearance override of text",
    value: "0.1",
  },
  {
    field: "wallThicknessOverride",
    name: "a wall thickness override below 0",
    value: -0.5,
  },
])(
  "a project file with $name is refused and changes no data",
  ({ field, value }) => {
    const store = createAppStore(createMemoryStorage());
    const text = withFieldValue(createProjectFileWithOverrides(), field, value);

    const result = store.dispatch(importProject(text));

    expect(result).toEqual({ imported: false, problem: "notProject" });
    expect(selectProjects(store.getState())).toEqual([]);
  },
);
