import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";

import { App } from "@/app";

test("the page shows the app name", () => {
  render(<App />);

  expect(screen.getByRole("heading", { name: "3D Print Tools" })).toBeDefined();
});
