import { expect, test } from "vitest";

import { addConstraint } from "@/store/operations/add-constraint";
import { createProject } from "@/store/operations/create-project";
import { selectConstraintLines } from "@/store/selectors/constraint-lines";
import { selectProjects } from "@/store/selectors/projects";
import { createAppStore } from "@/store/store";
import { createMemoryStorage } from "@/test-support/memory-storage";
import { createStoreWithProject } from "@/test-support/store-with-project";

test.each([
  { innerSize: "50.6", outerSize: "54.6", wallCount: 2 },
  { innerSize: "50.3", outerSize: "52.3", wallCount: 1 },
] as const)(
  "a part size of 50 with a wall count of $wallCount gives an inner size of $innerSize and an outer size of $outerSize",
  ({ innerSize, outerSize, wallCount }) => {
    const { projectId, store } = createStoreWithProject(createMemoryStorage());

    store.dispatch(
      addConstraint(projectId, { label: "Length", partSize: "50", wallCount }),
    );

    expect(selectConstraintLines(store.getState(), projectId)).toMatchObject([
      {
        clearance: "0.3",
        innerSize,
        label: "Length",
        outerSize,
        partSize: "50",
        wallCount,
        wallThickness: "2",
      },
    ]);
  },
);

test.each([
  { innerSize: "50.61", outerSize: "54.61", partSize: "50.005" },
  { innerSize: "1.61", outerSize: "5.61", partSize: "1.005" },
  { innerSize: "50.6", outerSize: "54.6", partSize: "50.004" },
  { innerSize: "50", outerSize: "54", partSize: "49.4" },
  { innerSize: "1.7", outerSize: "5.7", partSize: "1.1" },
  { innerSize: "0.9", outerSize: "4.9", partSize: "0.3" },
])(
  "a part size of $partSize gives an inner size of $innerSize and an outer size of $outerSize, rounded to the decimal places of the project",
  ({ innerSize, outerSize, partSize }) => {
    const { projectId, store } = createStoreWithProject(createMemoryStorage());

    store.dispatch(
      addConstraint(projectId, { label: "Width", partSize, wallCount: 2 }),
    );

    expect(selectConstraintLines(store.getState(), projectId)).toMatchObject([
      { innerSize, outerSize, partSize },
    ]);
  },
);

test.each([
  ["a label that is empty", { label: "   ", partSize: "50", wallCount: 2 }],
  ["a part size of 0", { label: "Length", partSize: "0", wallCount: 2 }],
  ["a part size below 0", { label: "Length", partSize: "-5", wallCount: 2 }],
  ["an empty part size", { label: "Length", partSize: "", wallCount: 2 }],
  ["a part size of text", { label: "Length", partSize: "long", wallCount: 2 }],
  [
    "a part size in hexadecimal",
    { label: "Length", partSize: "0x32", wallCount: 2 },
  ],
  [
    "a part size with an exponent",
    { label: "Length", partSize: "5e1", wallCount: 2 },
  ],
  ["a wall count of 0", { label: "Length", partSize: "50", wallCount: 0 }],
  ["a wall count of 3", { label: "Length", partSize: "50", wallCount: 3 }],
])("a constraint with %s is refused", (_name, draft) => {
  const { projectId, store } = createStoreWithProject(createMemoryStorage());

  const result = store.dispatch(addConstraint(projectId, draft));

  expect(result.added).toBe(false);
  expect(selectConstraintLines(store.getState(), projectId)).toEqual([]);
});

test("a constraint for a project that does not exist is refused", () => {
  const { store } = createStoreWithProject(createMemoryStorage());
  const draft = { label: "Length", partSize: "50", wallCount: 2 };

  const result = store.dispatch(addConstraint("no-project", draft));

  expect(result.added).toBe(false);
  expect(selectProjects(store.getState())).toMatchObject([{ constraints: [] }]);
});

test("a constraint label loses the spaces at its ends", () => {
  const { projectId, store } = createStoreWithProject(createMemoryStorage());
  const draft = { label: "  Length ", partSize: "50", wallCount: 2 };

  store.dispatch(addConstraint(projectId, draft));

  expect(selectConstraintLines(store.getState(), projectId)).toMatchObject([
    { label: "Length" },
  ]);
});

test("the constraints stay in the sequence in which the user added them", () => {
  const { projectId, store } = createStoreWithProject(createMemoryStorage());

  for (const label of ["Length", "Width", "Height"]) {
    const draft = { label, partSize: "50", wallCount: 2 };

    store.dispatch(addConstraint(projectId, draft));
  }

  expect(selectConstraintLines(store.getState(), projectId)).toMatchObject([
    { label: "Length" },
    { label: "Width" },
    { label: "Height" },
  ]);
});

test("two constraints can have the same label", () => {
  const { projectId, store } = createStoreWithProject(createMemoryStorage());
  const first = { label: "Length", partSize: "50", wallCount: 2 };
  const second = { label: "Length", partSize: "70", wallCount: 1 };

  store.dispatch(addConstraint(projectId, first));
  store.dispatch(addConstraint(projectId, second));

  expect(selectConstraintLines(store.getState(), projectId)).toMatchObject([
    { label: "Length", partSize: "50" },
    { label: "Length", partSize: "70" },
  ]);
});

test("a new constraint goes only into its project", () => {
  const { projectId, store } = createStoreWithProject(createMemoryStorage());
  const draft = { label: "Length", partSize: "50", wallCount: 2 };

  store.dispatch(createProject("Sensor box"));
  store.dispatch(addConstraint(projectId, draft));

  expect(selectProjects(store.getState())).toMatchObject([
    { constraints: [{ label: "Length" }] },
    { constraints: [] },
  ]);
});

test("the constraints are there after a reload", () => {
  const storage = createMemoryStorage();
  const { projectId, store } = createStoreWithProject(storage);
  const length = { label: "Length", partSize: "50", wallCount: 2 };
  const bumpOut = { label: "Bump-out", partSize: "12.5", wallCount: 1 };

  store.dispatch(addConstraint(projectId, length));
  store.dispatch(addConstraint(projectId, bumpOut));

  const linesAfterReload = selectConstraintLines(
    createAppStore(storage).getState(),
    projectId,
  );

  expect(linesAfterReload).toEqual(
    selectConstraintLines(store.getState(), projectId),
  );
  expect(linesAfterReload).toMatchObject([
    { innerSize: "50.6", label: "Length", outerSize: "54.6" },
    { innerSize: "12.8", label: "Bump-out", outerSize: "14.8" },
  ]);
});
