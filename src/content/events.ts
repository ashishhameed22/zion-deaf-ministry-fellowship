export type Event = {
  id: string;
  date: string; // ISO date
  title: string;
  locationId: string;
  description?: string;
};

const today = new Date();
const toISO = (d: Date) => d.toISOString();

export const events: Event[] = [
  {
    id: "sun-service-1",
    date: toISO(new Date(today.getFullYear(), today.getMonth(), today.getDate() + 2, 10, 0)),
    title: "Sunday Worship Service",
    locationId: "main-campus",
    description: "Join us for worship, word, and fellowship.",
  },
  {
    id: "midweek-1",
    date: toISO(new Date(today.getFullYear(), today.getMonth(), today.getDate() + 5, 19, 0)),
    title: "Midweek Gathering",
    locationId: "main-campus",
  },
  {
    id: "sun-service-2",
    date: toISO(new Date(today.getFullYear(), today.getMonth(), today.getDate() + 9, 9, 0)),
    title: "Sunday Worship Service",
    locationId: "north-campus",
  },
  {
    id: "youth-night",
    date: toISO(new Date(today.getFullYear(), today.getMonth(), today.getDate() + 12, 18, 30)),
    title: "Youth Night",
    locationId: "main-campus",
  },
];
