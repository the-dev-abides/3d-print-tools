import { expect, test } from "vitest";

import { selectDraftSizes } from "@/store/selectors/draft-sizes";
import { createMemoryStorage } from "@/test-support/memory-storage";
import { createStoreWithProject } from "@/test-support/store-with-project";

test.each([
  { innerSize: "50.6", outerSize: "54.6", wallCount: 2 },
  { innerSize: "50.3", outerSize: "52.3", wallCount: 1 },
])(
  "a constraint draft with a part size of 50 and a wall count of $wallCount shows an inner size of $innerSize and an outer size of $outerSize",
  ({ innerSize, outerSize, wallCount }) => {
    const { projectId, store } = createStoreWithProject(createMemoryStorage());
    const draft = { label: "Length", partSize: "50", wallCount };

    expect(selectDraftSizes(store.getState(), projectId, draft)).toEqual({
      innerSize,
      outerSize,
      permitted: true,
    });
  },
);

test("a constraint draft shows sizes that are rounded to the decimal places of the project", () => {
  const { projectId, store } = createStoreWithProject(createMemoryStorage());
  const draft = { label: "Length", partSize: "1.005", wallCount: 2 };

  expect(selectDraftSizes(store.getState(), projectId, draft)).toEqual({
    innerSize: "1.61",
    outerSize: "5.61",
    permitted: true,
  });
});

test.each([
  ["an empty label", { label: "", partSize: "50", wallCount: 2 }, ["label"]],
  [
    "a part size of 0",
    { label: "Length", partSize: "0", wallCount: 2 },
    ["partSize"],
  ],
  [
    "a part size of text",
    { label: "Length", partSize: "5 mm", wallCount: 2 },
    ["partSize"],
  ],
  [
    "a wall count of 3",
    { label: "Length", partSize: "50", wallCount: 3 },
    ["wallCount"],
  ],
  [
    "no label and no part size",
    { label: " ", partSize: "", wallCount: 2 },
    ["label", "partSize"],
  ],
])(
  "a constraint draft with %s shows no sizes and names the fields that are not permitted",
  (_name, draft, refusedFields) => {
    const { projectId, store } = createStoreWithProject(createMemoryStorage());

    expect(selectDraftSizes(store.getState(), projectId, draft)).toEqual({
      permitted: false,
      refusedFields,
    });
  },
);

test("a constraint draft for a project that does not exist shows no sizes", () => {
  const { store } = createStoreWithProject(createMemoryStorage());
  const draft = { label: "Length", partSize: "50", wallCount: 2 };

  expect(selectDraftSizes(store.getState(), "no-project", draft)).toEqual({
    permitted: false,
    refusedFields: [],
  });
});
