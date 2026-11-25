import { useDispatch, useSelector } from "react-redux";

import type { RootState } from "@/store/root-reducer";
import type { AppDispatch } from "@/store/store";

// The React hooks that connect a component to the store.
const useAppDispatch = useDispatch.withTypes<AppDispatch>();
const useAppSelector = useSelector.withTypes<RootState>();

export { useAppDispatch, useAppSelector };
