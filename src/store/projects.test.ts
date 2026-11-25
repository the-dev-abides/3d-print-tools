import { expect, test } from "vitest";

import { createProject } from "@/store/operations/create-project";
import { selectProjects } from "@/store/selectors/projects";
import { createAppStore } from "@/store/store";
import { createMemoryStorage } from "@/test-support/memory-storage";

test("a new project has the name, the defaults, and no constraints", () => {
  const store = createAppStore(createMemoryStorage());

  store.dispatch(createProject("ESP32 enclosure"));

  expect(selectProjects(store.getState())).toMatchObject([
    {
      constraints: [],
      decimalPlaces: 2,
      defaultClearance: 0.3,
      defaultWallThickness: 2,
      name: "ESP32 enclosure",
    },
  ]);
});

test("a project name that is empty is refused", () => {
  const store = createAppStore(createMemoryStorage());

  const result = store.dispatch(createProject("   "));

  expect(result.created).toBe(false);
  expect(selectProjects(store.getState())).toEqual([]);
});

test("a project name loses the spaces at its ends", () => {
  const store = createAppStore(createMemoryStorage());

  store.dispatch(createProject("  Sensor box "));

  expect(selectProjects(store.getState())).toMatchObject([
    { name: "Sensor box" },
  ]);
});
