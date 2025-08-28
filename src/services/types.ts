export type EventType = {
  id: number;
  title: string;
  event_date_time: string;
  description: string;
  image: string;
  event_type: string;
  contact_phone: string;
  contact_email: string;
  event_location: string;
};

export const eventTypes = [
  {
    value: "Kultura",
    label: "Kultura",
  },
  {
    value: "Sport",
    label: "Sport",
  },
  {
    value: "Zdrowie",
    label: "Zdrowie",
  },
];

export const INITIAL_FORM_VALUES: Omit<EventType, "id"> = {
  title: "",
  event_date_time: "",
  description: "",
  image: "",
  event_type: "",
  contact_phone: "",
  contact_email: "",
  event_location: "",
};
