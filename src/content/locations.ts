export type Location = {
  id: string;
  name: string;
  address: string;
  city: string;
  serviceTimes: string[];
  mapUrl: string;
};

export const locations: Location[] = [
  {
    id: "bryant-nagar",
    name: "Zion Deaf Ministry Fellowship",
    address: "Bryant Nagar 9th Street Middle, Bryant Nagar, Thoothukudi, Tamil Nadu 628008",
    city: "Thoothukudi, TN",
    serviceTimes: ["Sundays 10:30 PM"],
    mapUrl: "https://share.google/I2730XQCQssNWMAKg",
  },
  {
    id: "sivakasi",
    name: "Zion Deaf Ministry Fellowship",
    address: "Pothigai Nagar Rd, Satchiyapuram, Sivakasi, Tamil Nadu 626124",
    city: "Sivakasi, TN",
    serviceTimes: ["Sundays 10:30 PM"],
    mapUrl: "https://share.google/3r0Rp7n05NmUGdzsm",
  },
  {
    id: "tirunelveli",
    name: "Zion Deaf Ministry Fellowship",
    address: "Maharaja Nagar, Tirunelveli, Tamil Nadu 627011",
    city: "Tirunelveli, TN",
    serviceTimes: ["Sundays 10:30 PM"],
    mapUrl: "https://share.google/Yl1XkrEvNiPxl7JYG",
  },
];
