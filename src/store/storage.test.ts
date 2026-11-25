import { expect, test } from "vitest";

import { createProject } from "@/store/operations/create-project";
import { selectProjects } from "@/store/selectors/projects";
import { createAppStore } from "@/store/store";
import { createMemoryStorage } from "@/test-support/memory-storage";

// Gives each key that the storage object has.
const keysOf = (storage: Storage): string[] =>
  Array.from({ length: storage.length }, (_item, index) =>
    storage.key(index),
  ).filter((key) => key !== null);

// Gives each text that the storage object has.
const textsOf = (storage: Storage): (string | null)[] =>
  keysOf(storage).map((key) => storage.getItem(key));

/*
 * Makes saved data and then replaces it with the given text.
 * The test does not know the storage key, so it replaces each text.
 */
const createStorageWithSavedText = (text: string): Storage => {
  const storage = createMemoryStorage();

  createAppStore(storage).dispatch(createProject("ESP32 enclosure"));

  for (const key of keysOf(storage)) {
    storage.setItem(key, text);
  }

  return storage;
};

test("the projects are there after a reload", () => {
  const storage = createMemoryStorage();
  const store = createAppStore(storage);

  store.dispatch(createProject("ESP32 enclosure"));

  const storeAfterReload = createAppStore(storage);

  expect(selectProjects(storeAfterReload.getState())).toEqual(
    selectProjects(store.getState()),
  );
  expect(selectProjects(storeAfterReload.getState())).toMatchObject([
    { name: "ESP32 enclosure" },
  ]);
});

test("each new project is saved immediately", () => {
  const storage = createMemoryStorage();
  const store = createAppStore(storage);

  store.dispatch(createProject("ESP32 enclosure"));
  store.dispatch(createProject("Sensor box"));

  expect(selectProjects(createAppStore(storage).getState())).toMatchObject([
    { name: "ESP32 enclosure" },
    { name: "Sensor box" },
  ]);
});

test("the app starts with no projects when the storage is empty", () => {
  const store = createAppStore(createMemoryStorage());

  expect(selectProjects(store.getState())).toEqual([]);
});

test.each([
  ["text that is not JSON", "{ this is not JSON"],
  ["JSON that is not a list of projects", '{"projects":5}'],
])(
  "the app starts with no projects when the saved data is %s",
  (_name, text) => {
    const storage = createStorageWithSavedText(text);

    const store = createAppStore(storage);

    expect(selectProjects(store.getState())).toEqual([]);
  },
);

test("the app keeps saved data that is not valid", () => {
  const badText = "{ this is not JSON";
  const storage = createStorageWithSavedText(badText);

  const store = createAppStore(storage);

  store.dispatch(createProject("Sensor box"));

  expect(textsOf(storage)).toContain(badText);
  expect(selectProjects(createAppStore(storage).getState())).toMatchObject([
    { name: "Sensor box" },
  ]);
});
