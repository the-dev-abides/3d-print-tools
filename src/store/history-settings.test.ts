import { expect, test } from "vitest";

import { addConstraint } from "@/store/operations/add-constraint";
import { changeProjectSetting } from "@/store/operations/change-project-setting";
import { redo } from "@/store/operations/redo";
import { undo } from "@/store/operations/undo";
import { selectConstraintLines } from "@/store/selectors/constraint-lines";
import { selectProjectSettings } from "@/store/selectors/project-settings";
import { selectProjects } from "@/store/selectors/projects";
import { createMemoryStorage } from "@/test-support/memory-storage";
import { createStoreWithProject } from "@/test-support/store-with-project";

const length = { label: "Length", partSize: "50", wallCount: 2 } as const;

test("an undo reverses one change to a project setting", () => {
  const { projectId, store } = createStoreWithProject(createMemoryStorage());

  store.dispatch(addConstraint(projectId, length));
  store.dispatch(changeProjectSetting(projectId, "defaultWallThickness", "3"));
  store.dispatch(changeProjectSetting(projectId, "defaultClearance", "0.1"));
  store.dispatch(undo());

  expect(selectProjectSettings(store.getState(), projectId)).toMatchObject({
    defaultClearance: "0.3",
    defaultWallThickness: "3",
  });
  expect(selectConstraintLines(store.getState(), projectId)).toMatchObject([
    { innerSize: "50.6", outerSize: "56.6" },
  ]);
});

test("a redo applies a change to a project setting again", () => {
  const { projectId, store } = createStoreWithProject(createMemoryStorage());

  store.dispatch(changeProjectSetting(projectId, "decimalPlaces", "4"));
  store.dispatch(undo());
  store.dispatch(redo());

  expect(selectProjectSettings(store.getState(), projectId)).toMatchObject({
    decimalPlaces: "4",
  });
});

test("a project setting that gets its current value again is not an undo step", () => {
  const { projectId, store } = createStoreWithProject(createMemoryStorage());

  store.dispatch(changeProjectSetting(projectId, "defaultClearance", "0.3"));
  store.dispatch(undo());

  expect(selectProjects(store.getState())).toEqual([]);
});

test("a project setting that is refused is not an undo step", () => {
  const { projectId, store } = createStoreWithProject(createMemoryStorage());

  store.dispatch(changeProjectSetting(projectId, "decimalPlaces", "5"));
  store.dispatch(undo());

  expect(selectProjects(store.getState())).toEqual([]);
});

test("a constraint with an override does not change when an undo reverses a default change", () => {
  const { projectId, store } = createStoreWithProject(createMemoryStorage());
  const draft = { ...length, clearanceOverride: "0.5" };

  store.dispatch(addConstraint(projectId, draft));
  store.dispatch(changeProjectSetting(projectId, "defaultClearance", "0.1"));
  store.dispatch(undo());
  store.dispatch(changeProjectSetting(projectId, "defaultClearance", "0.2"));

  expect(selectConstraintLines(store.getState(), projectId)).toMatchObject([
    { clearance: "0.5", hasClearanceOverride: true, innerSize: "51" },
  ]);
});
