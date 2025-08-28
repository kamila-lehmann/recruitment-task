import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { EventType } from "./types";

const initialState: EventType[] = [];

export const eventsSlice = createSlice({
  name: "events",
  initialState,
  reducers: {
    fetchEvents: (state, action: PayloadAction<EventType[]>) => {
      return state.concat(action.payload);
    },
    addEvent: (state, action: PayloadAction<EventType>) => {
      state.push(action.payload);
    },
  },
});

export const { addEvent, fetchEvents } = eventsSlice.actions;
export default eventsSlice.reducer;
