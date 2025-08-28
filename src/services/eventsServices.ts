import type { EventType } from "./types";
import { serverAddress } from "../utils/serverAddress";

export const url = `${serverAddress}/data.json`;

export async function getEventsList(): Promise<EventType[]> {
  const response = await fetch(url);
  const events: EventType[] = await response.json();

  return events;
}

export async function createEvent(
  data: Omit<EventType, "id">,
  eventsLength: number
) {
  const newEvent = {
    id: Math.floor(Math.random() * 1000) + (eventsLength + 1),
    ...data,
  };

  const response = await fetch(`${serverAddress}/data.json`, {
    method: "POST",
    body: JSON.stringify(newEvent),
  });
  const resStatus = response.status;

  return { newEvent, resStatus };
}
