import { addConstraint } from "@/store/operations/add-constraint";
import { createStoreWithProject } from "@/test-support/store-with-project";

import type { ProjectStorage } from "@/store/storage";
import type { AppStore } from "@/store/store";

interface StoreWithExportProject {
  readonly projectId: string;
  readonly store: AppStore;
}

/*
 * Makes a store with one project for a test of the export and the import.
 * The project has two constraints.
 * The constraint "Length" has a part size of 50 and a wall count of 2.
 * The constraint "Bump-out" has a part size of 12.5 and a wall count of 1.
 */
export const createStoreWithExportProject = (
  storage: ProjectStorage,
): StoreWithExportProject => {
  const { projectId, store } = createStoreWithProject(storage);
  const length = { label: "Length", partSize: "50", wallCount: 2 } as const;
  const bumpOut = {
    label: "Bump-out",
    partSize: "12.5",
    wallCount: 1,
  } as const;

  store.dispatch(addConstraint(projectId, length));
  store.dispatch(addConstraint(projectId, bumpOut));

  return { projectId, store };
};
