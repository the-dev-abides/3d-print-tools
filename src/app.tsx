import { Provider } from "react-redux";
import { RouterProvider } from "react-router/dom";

import type { JSX } from "react";
import type { DataRouter } from "react-router";

import type { AppStore } from "@/store/store";

interface AppProps {
  readonly router: DataRouter;
  readonly store: AppStore;
}

// The root component. It connects the screens to the store and the router.
export const App = ({ router, store }: AppProps): JSX.Element => (
  <Provider store={store}>
    <RouterProvider router={router} />
  </Provider>
);
