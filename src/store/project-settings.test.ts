import { expect, test } from "vitest";

import { addConstraint } from "@/store/operations/add-constraint";
import { changeProjectSetting } from "@/store/operations/change-project-setting";
import { createProject } from "@/store/operations/create-project";
import { selectConstraintLines } from "@/store/selectors/constraint-lines";
import { selectProjectSettings } from "@/store/selectors/project-settings";
import { createAppStore } from "@/store/store";
import { createMemoryStorage } from "@/test-support/memory-storage";
import { createStoreWithProject } from "@/test-support/store-with-project";

test("a new project shows a default wall thickness of 2, a default clearance of 0.3, and 2 decimal places", () => {
  const { projectId, store } = createStoreWithProject(createMemoryStorage());

  expect(selectProjectSettings(store.getState(), projectId)).toEqual({
    decimalPlaces: "2",
    defaultClearance: "0.3",
    defaultWallThickness: "2",
  });
});

test("a constraint without an override follows a new project default immediately", () => {
  const { projectId, store } = createStoreWithProject(createMemoryStorage());
  const draft = { label: "Length", partSize: "50", wallCount: 2 } as const;

  store.dispatch(addConstraint(projectId, draft));
  store.dispatch(changeProjectSetting(projectId, "defaultWallThickness", "3"));
  store.dispatch(changeProjectSetting(projectId, "defaultClearance", "0.25"));

  expect(selectProjectSettings(store.getState(), projectId)).toMatchObject({
    defaultClearance: "0.25",
    defaultWallThickness: "3",
  });
  expect(selectConstraintLines(store.getState(), projectId)).toMatchObject([
    {
      clearance: "0.25",
      innerSize: "50.5",
      outerSize: "56.5",
      wallThickness: "3",
    },
  ]);
});

test.each([
  { decimalPlaces: "0", innerSize: "2", outerSize: "6" },
  { decimalPlaces: "1", innerSize: "1.8", outerSize: "5.8" },
  { decimalPlaces: "2", innerSize: "1.83", outerSize: "5.83" },
  { decimalPlaces: "3", innerSize: "1.835", outerSize: "5.835" },
  { decimalPlaces: "4", innerSize: "1.8346", outerSize: "5.8346" },
])(
  "a part size of 1.23456 with $decimalPlaces decimal places gives an inner size of $innerSize and an outer size of $outerSize",
  ({ decimalPlaces, innerSize, outerSize }) => {
    const { projectId, store } = createStoreWithProject(createMemoryStorage());
    const draft = {
      label: "Length",
      partSize: "1.23456",
      wallCount: 2,
    } as const;

    store.dispatch(addConstraint(projectId, draft));
    store.dispatch(
      changeProjectSetting(projectId, "decimalPlaces", decimalPlaces),
    );

    expect(selectConstraintLines(store.getState(), projectId)).toMatchObject([
      { innerSize, outerSize, partSize: "1.23456" },
    ]);
  },
);

test.each([
  { decimalPlaces: "0", innerSize: "2", outerSize: "6", partSize: "0.9" },
  { decimalPlaces: "1", innerSize: "1.1", outerSize: "5.1", partSize: "0.45" },
  {
    decimalPlaces: "2",
    innerSize: "1.61",
    outerSize: "5.61",
    partSize: "1.005",
  },
  {
    decimalPlaces: "3",
    innerSize: "1.601",
    outerSize: "5.601",
    partSize: "1.0005",
  },
  {
    decimalPlaces: "4",
    innerSize: "1.6001",
    outerSize: "5.6001",
    partSize: "1.00005",
  },
])(
  "a part size of $partSize with $decimalPlaces decimal places gives sizes that are rounded up at the digit 5",
  ({ decimalPlaces, innerSize, outerSize, partSize }) => {
    const { projectId, store } = createStoreWithProject(createMemoryStorage());
    const draft = { label: "Length", partSize, wallCount: 2 } as const;

    store.dispatch(addConstraint(projectId, draft));
    store.dispatch(
      changeProjectSetting(projectId, "decimalPlaces", decimalPlaces),
    );

    expect(selectConstraintLines(store.getState(), projectId)).toMatchObject([
      { innerSize, outerSize },
    ]);
  },
);

test.each([
  { decimalPlaces: "0", innerSize: "2", outerSize: "6" },
  { decimalPlaces: "1", innerSize: "1.7", outerSize: "5.7" },
  { decimalPlaces: "2", innerSize: "1.7", outerSize: "5.7" },
  { decimalPlaces: "3", innerSize: "1.7", outerSize: "5.7" },
  { decimalPlaces: "4", innerSize: "1.7", outerSize: "5.7" },
])(
  "a part size of 1.1 with $decimalPlaces decimal places gives sizes with no zeros at the end",
  ({ decimalPlaces, innerSize, outerSize }) => {
    const { projectId, store } = createStoreWithProject(createMemoryStorage());
    const draft = { label: "Width", partSize: "1.1", wallCount: 2 } as const;

    store.dispatch(addConstraint(projectId, draft));
    store.dispatch(
      changeProjectSetting(projectId, "decimalPlaces", decimalPlaces),
    );

    expect(selectConstraintLines(store.getState(), projectId)).toMatchObject([
      { innerSize, outerSize },
    ]);
  },
);

test("a change to the decimal places changes all results of the project and no typed value", () => {
  const { projectId, store } = createStoreWithProject(createMemoryStorage());
  const length = {
    label: "Length",
    partSize: "50.1234",
    wallCount: 2,
  } as const;
  const bumpOut = {
    label: "Bump-out",
    partSize: "12.3456",
    wallCount: 1,
  } as const;

  store.dispatch(addConstraint(projectId, length));
  store.dispatch(addConstraint(projectId, bumpOut));
  store.dispatch(changeProjectSetting(projectId, "defaultClearance", "0.125"));
  store.dispatch(changeProjectSetting(projectId, "decimalPlaces", "1"));

  expect(selectProjectSettings(store.getState(), projectId)).toEqual({
    decimalPlaces: "1",
    defaultClearance: "0.125",
    defaultWallThickness: "2",
  });
  expect(selectConstraintLines(store.getState(), projectId)).toMatchObject([
    {
      clearance: "0.125",
      innerSize: "50.4",
      outerSize: "54.4",
      partSize: "50.1234",
    },
    {
      clearance: "0.125",
      innerSize: "12.5",
      outerSize: "14.5",
      partSize: "12.3456",
    },
  ]);
});

test.each([
  ["a default wall thickness below 0", "defaultWallThickness", "-0.1"],
  ["a default wall thickness of text", "defaultWallThickness", "thick"],
  ["an empty default wall thickness", "defaultWallThickness", " "],
  ["a default wall thickness in hexadecimal", "defaultWallThickness", "0x2"],
  ["a default clearance below 0", "defaultClearance", "-1"],
  ["a default clearance of text", "defaultClearance", "0.3 mm"],
  ["an empty default clearance", "defaultClearance", ""],
  ["a default clearance with an exponent", "defaultClearance", "1e0"],
  ["decimal places below 0", "decimalPlaces", "-1"],
  ["decimal places above 4", "decimalPlaces", "5"],
  ["decimal places that are not a whole number", "decimalPlaces", "1.5"],
  ["decimal places of text", "decimalPlaces", "two"],
  ["decimal places with an exponent", "decimalPlaces", "1e0"],
  ["empty decimal places", "decimalPlaces", ""],
] as const)("%s is refused", (_name, setting, typedValue) => {
  const { projectId, store } = createStoreWithProject(createMemoryStorage());
  const draft = { label: "Length", partSize: "50", wallCount: 2 } as const;

  store.dispatch(addConstraint(projectId, draft));

  const result = store.dispatch(
    changeProjectSetting(projectId, setting, typedValue),
  );

  expect(result.permitted).toBe(false);
  expect(selectProjectSettings(store.getState(), projectId)).toEqual({
    decimalPlaces: "2",
    defaultClearance: "0.3",
    defaultWallThickness: "2",
  });
  expect(selectConstraintLines(store.getState(), projectId)).toMatchObject([
    { innerSize: "50.6", outerSize: "54.6" },
  ]);
});

test.each([
  ["a default wall thickness of 0", "defaultWallThickness", "0"],
  ["a default clearance of 0", "defaultClearance", "0"],
  ["decimal places of 0", "decimalPlaces", "0"],
  ["decimal places of 4", "decimalPlaces", "4"],
] as const)("%s is permitted", (_name, setting, typedValue) => {
  const { projectId, store } = createStoreWithProject(createMemoryStorage());

  const result = store.dispatch(
    changeProjectSetting(projectId, setting, typedValue),
  );

  expect(result.permitted).toBe(true);
  expect(selectProjectSettings(store.getState(), projectId)).toMatchObject({
    [setting]: typedValue,
  });
});

test("a project setting that gets its current value again is permitted and stays the same", () => {
  const { projectId, store } = createStoreWithProject(createMemoryStorage());

  const result = store.dispatch(
    changeProjectSetting(projectId, "defaultClearance", "0.30"),
  );

  expect(result.permitted).toBe(true);
  expect(selectProjectSettings(store.getState(), projectId)).toMatchObject({
    defaultClearance: "0.3",
  });
});

test("a project setting for a project that does not exist is refused", () => {
  const { projectId, store } = createStoreWithProject(createMemoryStorage());

  const result = store.dispatch(
    changeProjectSetting("no-project", "defaultClearance", "0.5"),
  );

  expect(result.permitted).toBe(false);
  expect(selectProjectSettings(store.getState(), "no-project")).toBeUndefined();
  expect(selectProjectSettings(store.getState(), projectId)).toMatchObject({
    defaultClearance: "0.3",
  });
});

test("a project setting changes only its project", () => {
  const { projectId, store } = createStoreWithProject(createMemoryStorage());
  const other = store.dispatch(createProject("Sensor box"));

  if (!other.created) {
    throw new Error("The store refused the project.");
  }

  store.dispatch(changeProjectSetting(projectId, "defaultWallThickness", "3"));

  expect(
    selectProjectSettings(store.getState(), other.projectId),
  ).toMatchObject({ defaultWallThickness: "2" });
});

test("the project settings are there after a reload", () => {
  const storage = createMemoryStorage();
  const { projectId, store } = createStoreWithProject(storage);

  store.dispatch(
    changeProjectSetting(projectId, "defaultWallThickness", "1.6"),
  );
  store.dispatch(changeProjectSetting(projectId, "defaultClearance", "0.2"));
  store.dispatch(changeProjectSetting(projectId, "decimalPlaces", "3"));

  expect(
    selectProjectSettings(createAppStore(storage).getState(), projectId),
  ).toEqual({
    decimalPlaces: "3",
    defaultClearance: "0.2",
    defaultWallThickness: "1.6",
  });
});
