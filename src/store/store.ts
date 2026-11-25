import { configureStore } from "@reduxjs/toolkit";

import type {
  Store,
  ThunkAction,
  ThunkDispatch,
  UnknownAction,
} from "@reduxjs/toolkit";
import { startProjectHistory } from "@/store/project-history";
import { rootReducer } from "@/store/root-reducer";
import { selectProjects } from "@/store/selectors/projects";
import { loadProjects, saveProjects } from "@/store/storage";

import type { RootState } from "@/store/root-reducer";
import type { ProjectStorage } from "@/store/storage";

type AppDispatch = ThunkDispatch<RootState, undefined, UnknownAction>;

type AppStore = Store<RootState> & { dispatch: AppDispatch };

// The type of an operation that reads the state or gives a result.
type AppThunk<Result = void> = ThunkAction<
  Result,
  RootState,
  undefined,
  UnknownAction
>;

/*
 * Makes the one store of the app.
 * The parameter is the browser storage. A test gives an in-memory object.
 * The store starts with the saved projects. It saves the projects after each
 * change.
 */
export const createAppStore = (storage: ProjectStorage): AppStore => {
  const store = configureStore({
    preloadedState: { projects: startProjectHistory(loadProjects(storage)) },
    reducer: rootReducer,
  });
  let savedProjects = selectProjects(store.getState());

  store.subscribe(() => {
    const projects = selectProjects(store.getState());

    if (projects !== savedProjects) {
      savedProjects = projects;
      saveProjects(storage, projects);
    }
  });

  return store;
};

export type { AppDispatch, AppStore, AppThunk };
