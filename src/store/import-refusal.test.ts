import { expect, test } from "vitest";

import { importProject } from "@/store/operations/import-project";
import { selectProjects } from "@/store/selectors/projects";
import { createAppStore } from "@/store/store";
import { createMemoryStorage } from "@/test-support/memory-storage";
import {
  exportProject,
  withFieldValue,
  withoutField,
} from "@/test-support/project-file";
import { createStoreWithExportProject } from "@/test-support/store-with-export-project";

import type { ImportProjectResult } from "@/store/operations/import-project";

/*
 * Imports the text into a store that has one project.
 * Then it makes sure that the store and the saved data did not change.
 * The parameter gets the text of the project file of that project.
 */
const importChangedFile = (
  change: (text: string) => string,
): ImportProjectResult => {
  const storage = createMemoryStorage();
  const { projectId, store } = createStoreWithExportProject(storage);
  const projectsBefore = selectProjects(store.getState());

  const result = store.dispatch(
    importProject(change(exportProject(store, projectId))),
  );

  expect(selectProjects(store.getState())).toEqual(projectsBefore);
  expect(selectProjects(createAppStore(storage).getState())).toEqual(
    projectsBefore,
  );

  return result;
};

test.each([
  ["text that is not JSON", "{ this is not JSON"],
  ["empty text", ""],
])("a project file with %s is refused and changes no data", (_name, text) => {
  const result = importChangedFile(() => text);

  expect(result).toEqual({ imported: false, problem: "notJson" });
});

test.each([
  ["JSON that is a number", "5"],
  ["JSON that is a list", "[]"],
  ["JSON that has no value", "null"],
  ["JSON that is an empty object", "{}"],
])("a project file with %s is refused and changes no data", (_name, text) => {
  const result = importChangedFile(() => text);

  expect(result).toEqual({ imported: false, problem: "notProject" });
});

test.each([
  "name",
  "decimalPlaces",
  "defaultClearance",
  "defaultWallThickness",
  "constraints",
  "label",
  "partSize",
  "wallCount",
  "schemaVersion",
])(
  "a project file without the field %s is refused and changes no data",
  (field) => {
    const result = importChangedFile((text) => withoutField(text, field));

    expect(result).toEqual({ imported: false, problem: "notProject" });
  },
);

test.each([
  { field: "name", name: "a project name that is empty", value: "   " },
  { field: "name", name: "a project name that is a number", value: 5 },
  { field: "decimalPlaces", name: "5 decimal places", value: 5 },
  { field: "decimalPlaces", name: "decimal places below 0", value: -1 },
  {
    field: "decimalPlaces",
    name: "decimal places that are not a whole number",
    value: 1.5,
  },
  {
    field: "defaultClearance",
    name: "a default clearance below 0",
    value: -0.1,
  },
  {
    field: "defaultClearance",
    name: "a default clearance of text",
    value: "0.3",
  },
  {
    field: "defaultWallThickness",
    name: "a default wall thickness below 0",
    value: -2,
  },
  {
    field: "constraints",
    name: "constraints that are not a list",
    value: "none",
  },
  { field: "label", name: "a constraint label that is empty", value: " " },
  { field: "partSize", name: "a part size of 0", value: 0 },
  { field: "partSize", name: "a part size below 0", value: -5 },
  { field: "partSize", name: "a part size of text", value: "50" },
  { field: "wallCount", name: "a wall count of 0", value: 0 },
  { field: "wallCount", name: "a wall count of 3", value: 3 },
  { field: "schemaVersion", name: "a schema version that is text", value: "1" },
])(
  "a project file with $name is refused and changes no data",
  ({ field, value }) => {
    const result = importChangedFile((text) =>
      withFieldValue(text, field, value),
    );

    expect(result).toEqual({ imported: false, problem: "notProject" });
  },
);

test.each([{ schemaVersion: 0 }, { schemaVersion: 2 }, { schemaVersion: 99 }])(
  "a project file with the schema version $schemaVersion, which the app does not know, is refused and changes no data",
  ({ schemaVersion }) => {
    const result = importChangedFile((text) =>
      withFieldValue(text, "schemaVersion", schemaVersion),
    );

    expect(result).toEqual({
      imported: false,
      problem: "unknownSchemaVersion",
    });
  },
);
