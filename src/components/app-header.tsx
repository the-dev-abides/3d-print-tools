import type { JSX } from "react";

// The bar at the top of each screen.
export const AppHeader = (): JSX.Element => (
  <header className="col-span-2 flex items-center border-b px-6 py-3">
    <h1 className="text-lg font-semibold">3D Print Tools</h1>
  </header>
);
