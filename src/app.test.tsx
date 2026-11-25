import { render, screen } from "@testing-library/react";
import { createMemoryRouter } from "react-router";
import { expect, test } from "vitest";

import { App } from "@/app";
import { routes } from "@/routes";
import { createAppStore } from "@/store/store";
import { createMemoryStorage } from "@/test-support/memory-storage";

test("the page shows the app name", () => {
  const store = createAppStore(createMemoryStorage());

  render(<App router={createMemoryRouter(routes)} store={store} />);

  expect(screen.getByRole("heading", { name: "3D Print Tools" })).toBeDefined();
});
