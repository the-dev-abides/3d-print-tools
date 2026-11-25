import { expect, test } from "vitest";

import { addConstraint } from "@/store/operations/add-constraint";
import { changeProjectSetting } from "@/store/operations/change-project-setting";
import { selectConstraintLines } from "@/store/selectors/constraint-lines";
import { selectDraftSizes } from "@/store/selectors/draft-sizes";
import { createAppStore } from "@/store/store";
import { createMemoryStorage } from "@/test-support/memory-storage";
import { createStoreWithProject } from "@/test-support/store-with-project";

const length = { label: "Length", partSize: "50", wallCount: 2 } as const;

test("a constraint with a wall thickness override uses the override in its outer size", () => {
  const { projectId, store } = createStoreWithProject(createMemoryStorage());
  const draft = { ...length, wallThicknessOverride: "1.2" };

  store.dispatch(addConstraint(projectId, draft));

  expect(selectConstraintLines(store.getState(), projectId)).toMatchObject([
    {
      clearance: "0.3",
      hasClearanceOverride: false,
      hasWallThicknessOverride: true,
      innerSize: "50.6",
      outerSize: "53",
      wallThickness: "1.2",
    },
  ]);
});

test("a constraint with a clearance override uses the override in its inner size and its outer size", () => {
  const { projectId, store } = createStoreWithProject(createMemoryStorage());
  const draft = { ...length, clearanceOverride: "0.5" };

  store.dispatch(addConstraint(projectId, draft));

  expect(selectConstraintLines(store.getState(), projectId)).toMatchObject([
    {
      clearance: "0.5",
      hasClearanceOverride: true,
      hasWallThicknessOverride: false,
      innerSize: "51",
      outerSize: "55",
      wallThickness: "2",
    },
  ]);
});

test("a constraint with a wall count of 1 uses each override one time", () => {
  const { projectId, store } = createStoreWithProject(createMemoryStorage());
  const draft = {
    clearanceOverride: "0.5",
    label: "Bump-out",
    partSize: "50",
    wallCount: 1,
    wallThicknessOverride: "1.2",
  } as const;

  store.dispatch(addConstraint(projectId, draft));

  expect(selectConstraintLines(store.getState(), projectId)).toMatchObject([
    { innerSize: "50.5", outerSize: "51.7" },
  ]);
});

test("an override of 0 is an override and not the project default", () => {
  const { projectId, store } = createStoreWithProject(createMemoryStorage());
  const draft = {
    ...length,
    clearanceOverride: "0",
    wallThicknessOverride: "0",
  };

  store.dispatch(addConstraint(projectId, draft));

  expect(selectConstraintLines(store.getState(), projectId)).toMatchObject([
    {
      clearance: "0",
      hasClearanceOverride: true,
      hasWallThicknessOverride: true,
      innerSize: "50",
      outerSize: "50",
      wallThickness: "0",
    },
  ]);
});

test("a constraint with an override does not change when the project default changes", () => {
  const { projectId, store } = createStoreWithProject(createMemoryStorage());
  const withOverrides = {
    ...length,
    clearanceOverride: "0.5",
    wallThicknessOverride: "1.2",
  };

  store.dispatch(addConstraint(projectId, withOverrides));
  store.dispatch(addConstraint(projectId, { ...length, label: "Width" }));
  store.dispatch(changeProjectSetting(projectId, "defaultWallThickness", "3"));
  store.dispatch(changeProjectSetting(projectId, "defaultClearance", "0.1"));

  expect(selectConstraintLines(store.getState(), projectId)).toMatchObject([
    {
      clearance: "0.5",
      innerSize: "51",
      label: "Length",
      outerSize: "53.4",
      wallThickness: "1.2",
    },
    {
      clearance: "0.1",
      innerSize: "50.2",
      label: "Width",
      outerSize: "56.2",
      wallThickness: "3",
    },
  ]);
});

test("a constraint with one override follows the project default for the other value", () => {
  const { projectId, store } = createStoreWithProject(createMemoryStorage());
  const draft = { ...length, clearanceOverride: "0.5" };

  store.dispatch(addConstraint(projectId, draft));
  store.dispatch(changeProjectSetting(projectId, "defaultWallThickness", "3"));
  store.dispatch(changeProjectSetting(projectId, "defaultClearance", "0.1"));

  expect(selectConstraintLines(store.getState(), projectId)).toMatchObject([
    { clearance: "0.5", innerSize: "51", outerSize: "57", wallThickness: "3" },
  ]);
});

test.each([
  ["no override text", length],
  [
    "empty override text",
    { ...length, clearanceOverride: "", wallThicknessOverride: "" },
  ],
  [
    "override text of spaces",
    { ...length, clearanceOverride: " ", wallThicknessOverride: "  " },
  ],
])(
  "a constraint with %s has no override and follows a new project default",
  (_name, draft) => {
    const { projectId, store } = createStoreWithProject(createMemoryStorage());

    store.dispatch(addConstraint(projectId, draft));
    store.dispatch(
      changeProjectSetting(projectId, "defaultWallThickness", "3"),
    );
    store.dispatch(changeProjectSetting(projectId, "defaultClearance", "0.1"));

    expect(selectConstraintLines(store.getState(), projectId)).toMatchObject([
      {
        clearance: "0.1",
        hasClearanceOverride: false,
        hasWallThicknessOverride: false,
        innerSize: "50.2",
        outerSize: "56.2",
        wallThickness: "3",
      },
    ]);
  },
);

test("an override that has the value of the project default stays when the project default changes", () => {
  const { projectId, store } = createStoreWithProject(createMemoryStorage());
  const draft = {
    ...length,
    clearanceOverride: "0.3",
    wallThicknessOverride: "2",
  };

  store.dispatch(addConstraint(projectId, draft));
  store.dispatch(changeProjectSetting(projectId, "defaultWallThickness", "3"));
  store.dispatch(changeProjectSetting(projectId, "defaultClearance", "0.1"));

  expect(selectConstraintLines(store.getState(), projectId)).toMatchObject([
    {
      clearance: "0.3",
      hasClearanceOverride: true,
      hasWallThicknessOverride: true,
      innerSize: "50.6",
      outerSize: "54.6",
      wallThickness: "2",
    },
  ]);
});

test("an override that is not set is still not set after a reload and a default change", () => {
  const storage = createMemoryStorage();
  const { projectId, store } = createStoreWithProject(storage);

  store.dispatch(addConstraint(projectId, length));
  store.dispatch(
    addConstraint(projectId, {
      ...length,
      label: "Width",
      wallThicknessOverride: "1.2",
    }),
  );

  const reloadedStore = createAppStore(storage);

  reloadedStore.dispatch(
    changeProjectSetting(projectId, "defaultWallThickness", "3"),
  );
  reloadedStore.dispatch(
    changeProjectSetting(projectId, "defaultClearance", "0.1"),
  );

  expect(
    selectConstraintLines(reloadedStore.getState(), projectId),
  ).toMatchObject([
    {
      clearance: "0.1",
      hasClearanceOverride: false,
      hasWallThicknessOverride: false,
      wallThickness: "3",
    },
    {
      clearance: "0.1",
      hasClearanceOverride: false,
      hasWallThicknessOverride: true,
      wallThickness: "1.2",
    },
  ]);
});

test.each([
  ["a wall thickness override below 0", { wallThicknessOverride: "-1" }],
  ["a wall thickness override of text", { wallThicknessOverride: "thin" }],
  [
    "a wall thickness override in hexadecimal",
    { wallThicknessOverride: "0x2" },
  ],
  ["a clearance override below 0", { clearanceOverride: "-0.1" }],
  ["a clearance override with an exponent", { clearanceOverride: "1e0" }],
  ["a clearance override of text", { clearanceOverride: "0.2 mm" }],
])("a constraint with %s is refused", (_name, overrides) => {
  const { projectId, store } = createStoreWithProject(createMemoryStorage());
  const draft = { ...length, ...overrides };

  const result = store.dispatch(addConstraint(projectId, draft));

  expect(result.added).toBe(false);
  expect(selectConstraintLines(store.getState(), projectId)).toEqual([]);
  expect(selectDraftSizes(store.getState(), projectId, draft)).toEqual({
    permitted: false,
    refusedFields: Object.keys(overrides),
  });
});

test("a constraint draft with overrides shows sizes that use the overrides", () => {
  const { projectId, store } = createStoreWithProject(createMemoryStorage());
  const draft = {
    ...length,
    clearanceOverride: "0.5",
    wallThicknessOverride: "1.2",
  };

  expect(selectDraftSizes(store.getState(), projectId, draft)).toEqual({
    innerSize: "51",
    outerSize: "53.4",
    permitted: true,
  });
});

test("a constraint draft with empty override text shows sizes that use the project defaults", () => {
  const { projectId, store } = createStoreWithProject(createMemoryStorage());
  const draft = { ...length, clearanceOverride: "", wallThicknessOverride: "" };

  store.dispatch(changeProjectSetting(projectId, "defaultClearance", "0.1"));

  expect(selectDraftSizes(store.getState(), projectId, draft)).toEqual({
    innerSize: "50.2",
    outerSize: "54.2",
    permitted: true,
  });
});
