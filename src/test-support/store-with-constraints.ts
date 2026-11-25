import { addConstraint } from "@/store/operations/add-constraint";
import { createStoreWithProject } from "@/test-support/store-with-project";

import type { ProjectStorage } from "@/store/storage";
import type { AppStore } from "@/store/store";

interface StoreWithConstraints {
  // The identifiers of the constraints, in the sequence of the labels.
  readonly constraintIds: readonly string[];
  readonly projectId: string;
  readonly store: AppStore;
}

/*
 * Makes a store with one new project and its constraints for a test.
 * The project has one constraint for each label.
 * Each constraint has a part size of 50 and a wall count of 2.
 */
export const createStoreWithConstraints = (
  storage: ProjectStorage,
  labels: readonly string[],
): StoreWithConstraints => {
  const { projectId, store } = createStoreWithProject(storage);

  const constraintIds = labels.map((label) => {
    const draft = { label, partSize: "50", wallCount: 2 } as const;
    const result = store.dispatch(addConstraint(projectId, draft));

    if (!result.added) {
      throw new Error("The store refused the constraint.");
    }

    return result.constraintId;
  });

  return { constraintIds, projectId, store };
};
