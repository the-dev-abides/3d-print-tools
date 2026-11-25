import { expect, test } from "vitest";

import { createProject } from "@/store/operations/create-project";
import { duplicateProject } from "@/store/operations/duplicate-project";
import { selectConstraintLines } from "@/store/selectors/constraint-lines";
import { selectProject, selectProjects } from "@/store/selectors/projects";
import { createAppStore } from "@/store/store";
import { createMemoryStorage } from "@/test-support/memory-storage";
import { createStoreWithConstraints } from "@/test-support/store-with-constraints";
import { createStoreWithProject } from "@/test-support/store-with-project";

import type { AppStore } from "@/store/store";

// Gives the name of each project, in sequence.
const namesOf = (store: AppStore): string[] =>
  selectProjects(store.getState()).map((project) => project.name);

test('a duplicate has a new identifier, the same data, and "(copy)" in its name', () => {
  const { projectId, store } = createStoreWithConstraints(
    createMemoryStorage(),
    ["Length", "Width"],
  );

  const result = store.dispatch(duplicateProject(projectId));
  const [original, duplicate] = selectProjects(store.getState());

  expect(result).toEqual({ duplicated: true, projectId: duplicate?.id });
  expect(duplicate?.id).not.toBe(projectId);
  expect(original).toMatchObject({ id: projectId, name: "ESP32 enclosure" });
  expect(duplicate).toMatchObject({
    constraints: [
      { label: "Length", partSize: 50, wallCount: 2 },
      { label: "Width", partSize: 50, wallCount: 2 },
    ],
    decimalPlaces: 2,
    defaultClearance: 0.3,
    defaultWallThickness: 2,
    name: "ESP32 enclosure (copy)",
  });
});

test("each constraint of a duplicate has a new identifier", () => {
  const { constraintIds, projectId, store } = createStoreWithConstraints(
    createMemoryStorage(),
    ["Length", "Width"],
  );

  store.dispatch(duplicateProject(projectId));

  const [, duplicate] = selectProjects(store.getState());
  const lines = selectConstraintLines(store.getState(), duplicate?.id ?? "");
  const [lengthId, widthId] = lines.map((line) => line.id);

  expect(lines).toMatchObject([{ label: "Length" }, { label: "Width" }]);
  expect(lengthId).not.toBe(widthId);
  expect(constraintIds).not.toContain(lengthId);
  expect(constraintIds).not.toContain(widthId);
});

test("a duplicate goes directly after the original project", () => {
  const { projectId, store } = createStoreWithProject(createMemoryStorage());

  store.dispatch(createProject("Sensor box"));
  store.dispatch(duplicateProject(projectId));

  expect(namesOf(store)).toEqual([
    "ESP32 enclosure",
    "ESP32 enclosure (copy)",
    "Sensor box",
  ]);
});

test("a duplicate of a project that does not exist is refused", () => {
  const { store } = createStoreWithProject(createMemoryStorage());

  const result = store.dispatch(duplicateProject("no-project"));

  expect(result.duplicated).toBe(false);
  expect(namesOf(store)).toEqual(["ESP32 enclosure"]);
});

test("a duplicate with its constraints is there after a reload", () => {
  const storage = createMemoryStorage();
  const { projectId, store } = createStoreWithConstraints(storage, ["Length"]);

  store.dispatch(duplicateProject(projectId));

  const reloaded = createAppStore(storage);
  const [, duplicate] = selectProjects(reloaded.getState());
  const duplicateId = duplicate?.id ?? "";

  expect(selectProject(reloaded.getState(), duplicateId)?.name).toBe(
    "ESP32 enclosure (copy)",
  );
  expect(selectConstraintLines(reloaded.getState(), duplicateId)).toMatchObject(
    [{ innerSize: "50.6", label: "Length", outerSize: "54.6" }],
  );
});
