import { expect, test } from "vitest";

import { deleteConstraint } from "@/store/operations/delete-constraint";
import { duplicateProject } from "@/store/operations/duplicate-project";
import { editConstraint } from "@/store/operations/edit-constraint";
import { renameProject } from "@/store/operations/rename-project";
import { selectConstraintLines } from "@/store/selectors/constraint-lines";
import { selectProject } from "@/store/selectors/projects";
import { createMemoryStorage } from "@/test-support/memory-storage";
import { createStoreWithConstraints } from "@/test-support/store-with-constraints";

import type { AppStore } from "@/store/store";

const depthDraft = { label: "Depth", partSize: "30", wallCount: 1 } as const;

// The lines of a project that no operation changed.
const unchangedLines = [
  { innerSize: "50.6", label: "Length", outerSize: "54.6" },
  { innerSize: "50.6", label: "Width", outerSize: "54.6" },
];

interface StoreWithDuplicate {
  readonly duplicateId: string;
  readonly originalId: string;
  readonly store: AppStore;
}

// Makes a store with one project and its duplicate. Each has 2 constraints.
const createStoreWithDuplicate = (): StoreWithDuplicate => {
  const { projectId, store } = createStoreWithConstraints(
    createMemoryStorage(),
    ["Length", "Width"],
  );
  const result = store.dispatch(duplicateProject(projectId));

  if (!result.duplicated) {
    throw new Error("The store refused the duplicate.");
  }

  return { duplicateId: result.projectId, originalId: projectId, store };
};

// Does each type of change to one project and to its constraints.
const changeProject = (store: AppStore, projectId: string): void => {
  const [lengthId = "", widthId = ""] = selectConstraintLines(
    store.getState(),
    projectId,
  ).map((line) => line.id);

  store.dispatch(renameProject(projectId, "Sensor box"));
  store.dispatch(editConstraint(projectId, lengthId, depthDraft));
  store.dispatch(deleteConstraint(projectId, widthId));
};

test("a change to the duplicate does not change the original project", () => {
  const { duplicateId, originalId, store } = createStoreWithDuplicate();

  changeProject(store, duplicateId);

  expect(selectProject(store.getState(), duplicateId)?.name).toBe("Sensor box");
  expect(selectProject(store.getState(), originalId)?.name).toBe(
    "ESP32 enclosure",
  );
  expect(selectConstraintLines(store.getState(), originalId)).toMatchObject(
    unchangedLines,
  );
});

test("a change to the original project does not change the duplicate", () => {
  const { duplicateId, originalId, store } = createStoreWithDuplicate();

  changeProject(store, originalId);

  expect(selectProject(store.getState(), originalId)?.name).toBe("Sensor box");
  expect(selectProject(store.getState(), duplicateId)?.name).toBe(
    "ESP32 enclosure (copy)",
  );
  expect(selectConstraintLines(store.getState(), duplicateId)).toMatchObject(
    unchangedLines,
  );
});
