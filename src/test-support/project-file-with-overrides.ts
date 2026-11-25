import { addConstraint } from "@/store/operations/add-constraint";
import { changeProjectSetting } from "@/store/operations/change-project-setting";
import { createMemoryStorage } from "@/test-support/memory-storage";
import { exportProject } from "@/test-support/project-file";
import { createStoreWithProject } from "@/test-support/store-with-project";

const settings = [
  ["defaultWallThickness", "3"],
  ["defaultClearance", "0.25"],
  ["decimalPlaces", "3"],
] as const;

const constraintDrafts = [
  { label: "Length", partSize: "50", wallCount: 2 },
  {
    clearanceOverride: "0.1",
    label: "Lid",
    partSize: "30",
    wallCount: 2,
    wallThicknessOverride: "1.2",
  },
  {
    clearanceOverride: "0.15",
    label: "Bump-out",
    partSize: "12.345",
    wallCount: 1,
  },
] as const;

/*
 * Gives the text of the project file of a project with changed settings.
 * The project has a default wall thickness of 3, a default clearance of
 * 0.25, and 3 decimal places.
 * The constraint "Length" has no override.
 * The constraint "Lid" has the two overrides.
 * The constraint "Bump-out" has a clearance override only.
 */
export const createProjectFileWithOverrides = (): string => {
  const { projectId, store } = createStoreWithProject(createMemoryStorage());

  for (const [setting, value] of settings) {
    store.dispatch(changeProjectSetting(projectId, setting, value));
  }

  for (const draft of constraintDrafts) {
    store.dispatch(addConstraint(projectId, draft));
  }

  return exportProject(store, projectId);
};
