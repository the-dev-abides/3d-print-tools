import { expect, test } from "vitest";

import { addConstraint } from "@/store/operations/add-constraint";
import { createProject } from "@/store/operations/create-project";
import { redo } from "@/store/operations/redo";
import { undo } from "@/store/operations/undo";
import { selectConstraintLines } from "@/store/selectors/constraint-lines";
import { selectProjects } from "@/store/selectors/projects";
import { createAppStore } from "@/store/store";
import { createMemoryStorage } from "@/test-support/memory-storage";
import { createStoreWithProject } from "@/test-support/store-with-project";

const length = { label: "Length", partSize: "50", wallCount: 2 } as const;
const width = { label: "Width", partSize: "30", wallCount: 2 } as const;

test("an undo removes a project that the user created", () => {
  const store = createAppStore(createMemoryStorage());

  store.dispatch(createProject("ESP32 enclosure"));
  store.dispatch(undo());

  expect(selectProjects(store.getState())).toEqual([]);
});

test("a redo creates the project again after an undo", () => {
  const store = createAppStore(createMemoryStorage());

  store.dispatch(createProject("ESP32 enclosure"));

  const projects = selectProjects(store.getState());

  store.dispatch(undo());
  store.dispatch(redo());

  expect(selectProjects(store.getState())).toEqual(projects);
  expect(projects).toMatchObject([{ name: "ESP32 enclosure" }]);
});

test("an undo removes a constraint that the user added", () => {
  const { projectId, store } = createStoreWithProject(createMemoryStorage());

  store.dispatch(addConstraint(projectId, length));
  store.dispatch(undo());

  expect(selectConstraintLines(store.getState(), projectId)).toEqual([]);
  expect(selectProjects(store.getState())).toMatchObject([
    { name: "ESP32 enclosure" },
  ]);
});

test("a redo adds the constraint again after an undo", () => {
  const { projectId, store } = createStoreWithProject(createMemoryStorage());

  store.dispatch(addConstraint(projectId, length));
  store.dispatch(undo());
  store.dispatch(redo());

  expect(selectConstraintLines(store.getState(), projectId)).toMatchObject([
    { innerSize: "50.6", label: "Length", outerSize: "54.6" },
  ]);
});

test("each constraint that the user adds is one undo step", () => {
  const { projectId, store } = createStoreWithProject(createMemoryStorage());

  store.dispatch(addConstraint(projectId, length));
  store.dispatch(addConstraint(projectId, width));
  store.dispatch(undo());

  expect(selectConstraintLines(store.getState(), projectId)).toMatchObject([
    { label: "Length" },
  ]);

  store.dispatch(undo());

  expect(selectConstraintLines(store.getState(), projectId)).toEqual([]);
});

test("a constraint that is refused is not an undo step", () => {
  const { projectId, store } = createStoreWithProject(createMemoryStorage());

  store.dispatch(addConstraint(projectId, length));
  store.dispatch(addConstraint(projectId, { ...width, partSize: "0" }));
  store.dispatch(undo());

  expect(selectConstraintLines(store.getState(), projectId)).toEqual([]);
});

test("an undo with an empty undo history changes nothing", () => {
  const storage = createMemoryStorage();

  createAppStore(storage).dispatch(createProject("ESP32 enclosure"));

  const store = createAppStore(storage);

  store.dispatch(undo());

  expect(selectProjects(store.getState())).toMatchObject([
    { name: "ESP32 enclosure" },
  ]);
});

test("a redo with an empty redo history changes nothing", () => {
  const { projectId, store } = createStoreWithProject(createMemoryStorage());

  store.dispatch(addConstraint(projectId, length));
  store.dispatch(redo());

  expect(selectConstraintLines(store.getState(), projectId)).toMatchObject([
    { label: "Length" },
  ]);
});

test("one undo history applies to all projects", () => {
  const { projectId, store } = createStoreWithProject(createMemoryStorage());

  store.dispatch(addConstraint(projectId, length));
  store.dispatch(createProject("Sensor box"));
  store.dispatch(undo());
  store.dispatch(undo());

  expect(selectProjects(store.getState())).toMatchObject([
    { constraints: [], name: "ESP32 enclosure" },
  ]);
});

test("a reload shows the projects from after an undo", () => {
  const storage = createMemoryStorage();
  const { projectId, store } = createStoreWithProject(storage);

  store.dispatch(addConstraint(projectId, length));
  store.dispatch(undo());

  const storeAfterReload = createAppStore(storage);

  expect(selectConstraintLines(storeAfterReload.getState(), projectId)).toEqual(
    [],
  );
  expect(selectProjects(storeAfterReload.getState())).toMatchObject([
    { name: "ESP32 enclosure" },
  ]);
});

test("a reload shows the projects from after a redo", () => {
  const storage = createMemoryStorage();
  const { projectId, store } = createStoreWithProject(storage);

  store.dispatch(addConstraint(projectId, length));
  store.dispatch(undo());
  store.dispatch(redo());

  expect(
    selectConstraintLines(createAppStore(storage).getState(), projectId),
  ).toMatchObject([{ label: "Length" }]);
});
