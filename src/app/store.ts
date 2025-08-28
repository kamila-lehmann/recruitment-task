import { configureStore } from "@reduxjs/toolkit";
import eventsReducer from "../services/eventsSlice";

export const store = configureStore({
  reducer: {
    events: eventsReducer,
  },
});

export type AppStore = typeof store;
export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof store.getState>;
