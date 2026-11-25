import { expect, test } from "vitest";

import { addConstraint } from "@/store/operations/add-constraint";
import { changeProjectSetting } from "@/store/operations/change-project-setting";
import { duplicateProject } from "@/store/operations/duplicate-project";
import { selectConstraintLines } from "@/store/selectors/constraint-lines";
import { selectProjects } from "@/store/selectors/projects";
import { createMemoryStorage } from "@/test-support/memory-storage";
import { createStoreWithProject } from "@/test-support/store-with-project";

import type { AppStore } from "@/store/store";

const length = { label: "Length", partSize: "50", wallCount: 2 } as const;
const lid = {
  clearanceOverride: "0.1",
  label: "Lid",
  partSize: "30",
  wallCount: 2,
  wallThicknessOverride: "1.2",
} as const;

interface StoreWithDuplicate {
  readonly duplicateId: string;
  readonly originalId: string;
  readonly store: AppStore;
}

/*
 * Makes a store with one project and its duplicate.
 * The project has a default wall thickness of 3 and a default clearance of
 * 0.25. The constraint "Length" has no override. The constraint "Lid" has
 * the two overrides.
 */
const createStoreWithDuplicate = (): StoreWithDuplicate => {
  const { projectId, store } = createStoreWithProject(createMemoryStorage());

  store.dispatch(changeProjectSetting(projectId, "defaultWallThickness", "3"));
  store.dispatch(changeProjectSetting(projectId, "defaultClearance", "0.25"));
  store.dispatch(addConstraint(projectId, length));
  store.dispatch(addConstraint(projectId, lid));

  const result = store.dispatch(duplicateProject(projectId));

  if (!result.duplicated) {
    throw new Error("The store refused the duplicate.");
  }

  return { duplicateId: result.projectId, originalId: projectId, store };
};

test("a duplicate keeps the changed settings of the project", () => {
  const { store } = createStoreWithDuplicate();

  expect(selectProjects(store.getState())).toMatchObject([
    { defaultClearance: 0.25, defaultWallThickness: 3 },
    {
      defaultClearance: 0.25,
      defaultWallThickness: 3,
      name: "ESP32 enclosure (copy)",
    },
  ]);
});

test("a duplicate keeps the overrides of each constraint", () => {
  const { duplicateId, store } = createStoreWithDuplicate();

  expect(selectConstraintLines(store.getState(), duplicateId)).toMatchObject([
    {
      hasClearanceOverride: false,
      hasWallThicknessOverride: false,
      innerSize: "50.5",
      label: "Length",
      outerSize: "56.5",
    },
    {
      clearance: "0.1",
      hasClearanceOverride: true,
      hasWallThicknessOverride: true,
      innerSize: "30.2",
      label: "Lid",
      outerSize: "32.6",
      wallThickness: "1.2",
    },
  ]);
});

test("a default change in the original project does not change the duplicate", () => {
  const { duplicateId, originalId, store } = createStoreWithDuplicate();

  store.dispatch(changeProjectSetting(originalId, "defaultClearance", "1"));

  expect(selectConstraintLines(store.getState(), originalId)).toMatchObject([
    { innerSize: "52", label: "Length" },
    { innerSize: "30.2", label: "Lid" },
  ]);
  expect(selectConstraintLines(store.getState(), duplicateId)).toMatchObject([
    { innerSize: "50.5", label: "Length" },
    { innerSize: "30.2", label: "Lid" },
  ]);
});
