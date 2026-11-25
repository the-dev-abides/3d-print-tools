import { expect, test } from "vitest";

import { addConstraint } from "@/store/operations/add-constraint";
import { selectConstraintLines } from "@/store/selectors/constraint-lines";
import {
  copyTextOfDraftSizes,
  copyTextOfLine,
} from "@/store/selectors/copy-text";
import { selectDraftSizes } from "@/store/selectors/draft-sizes";
import { createMemoryStorage } from "@/test-support/memory-storage";
import { createStoreWithProject } from "@/test-support/store-with-project";

test("the text for a copy of an inner size or an outer size of a constraint is the shown number without a unit", () => {
  const { projectId, store } = createStoreWithProject(createMemoryStorage());
  const draft = { label: "Length", partSize: "50", wallCount: 2 } as const;

  store.dispatch(addConstraint(projectId, draft));

  const lines = selectConstraintLines(store.getState(), projectId);
  const copiedTexts = lines.map((line) => ({
    innerSize: copyTextOfLine(line, "innerSize"),
    outerSize: copyTextOfLine(line, "outerSize"),
  }));

  expect(lines).toMatchObject([{ innerSize: "50.6", outerSize: "54.6" }]);
  expect(copiedTexts).toEqual([{ innerSize: "50.6", outerSize: "54.6" }]);
});

test("the text for a copy of a result of a constraint draft is the shown number without a unit", () => {
  const { projectId, store } = createStoreWithProject(createMemoryStorage());
  const draft = { label: "Bump-out", partSize: "12.5", wallCount: 1 } as const;

  const sizes = selectDraftSizes(store.getState(), projectId, draft);

  expect(sizes).toMatchObject({ innerSize: "12.8", outerSize: "14.8" });
  expect(copyTextOfDraftSizes(sizes, "innerSize")).toBe("12.8");
  expect(copyTextOfDraftSizes(sizes, "outerSize")).toBe("14.8");
});

test("a constraint draft that is not permitted has no text for a copy", () => {
  const { projectId, store } = createStoreWithProject(createMemoryStorage());
  const draft = { label: "Length", partSize: "0", wallCount: 2 } as const;

  const sizes = selectDraftSizes(store.getState(), projectId, draft);

  expect(copyTextOfDraftSizes(sizes, "innerSize")).toBe("");
  expect(copyTextOfDraftSizes(sizes, "outerSize")).toBe("");
});
