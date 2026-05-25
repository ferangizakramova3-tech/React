import { configureStore } from "@reduxjs/toolkit";
import carReducer from "./carSlice";
import modelReducer from "./modelSlice";

export const store = configureStore({
  reducer: {
    car: carReducer,
    model: modelReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;