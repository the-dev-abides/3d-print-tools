import { createProject } from "@/store/operations/create-project";
import { createAppStore } from "@/store/store";

import type { ProjectStorage } from "@/store/storage";
import type { AppStore } from "@/store/store";

interface StoreWithProject {
  readonly projectId: string;
  readonly store: AppStore;
}

/*
 * Makes a store with one new project for a test.
 * The project has the new-project defaults and no constraints.
 */
export const createStoreWithProject = (
  storage: ProjectStorage,
): StoreWithProject => {
  const store = createAppStore(storage);
  const result = store.dispatch(createProject("ESP32 enclosure"));

  if (!result.created) {
    throw new Error("The store refused the project.");
  }

  return { projectId: result.projectId, store };
};
