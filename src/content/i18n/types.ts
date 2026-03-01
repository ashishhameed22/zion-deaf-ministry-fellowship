export type LanguageCode = "en" | "ta" | "te" | "hi";

export type Pastor = {
  name: string;
  role: string;
  experience: string;
  focus?: string;
  bio?: string;
};

export type LocationPastorGroup = {
  locationId: string;
  locationName: string;
  city: string;
  pastors: Pastor[];
};

export type Location = {
  id: string;
  name: string;
  address: string;
  city: string;
  serviceTimes: string[];
  mapUrl: string;
};

export type Event = {
  id: string;
  date: string;
  title: string;
  locationId: string;
  description?: string;
};

export type GalleryItem = {
  src: string;
  alt: string;
};

export type VideoItem = {
  id: string;
  title: string;
};

export type SiteContent = {
  locale: string;
  church: {
    name: string;
    shortName: string;
    tagline: string;
    mission: string;
    aboutIntro: string;
    aboutContent: string[];
    aboutMore: string;
    aboutLess: string;
    headPastorsTitle: string;
    locationPastorsTitle: string;
    leadershipFocusLabel: string;
    headPastors: Pastor[];
    locationPastors: LocationPastorGroup[];
    socials: { label: string; url: string }[];
  };
  nav: {
    about: string;
    locations: string;
    worship: string;
    gallery: string;
    videos: string;
    give: string;
    contact: string;
  };
  hero: {
    give: string;
    contact: string;
  };
  locationsSection: {
    title: string;
    description: string;
    viewOnMaps: string;
  };
  locations: Location[];
  worshipSection: {
    title: string;
    description: string;
    tba: string;
    viewAllServices: string;
  };
  events: Event[];
  gallerySection: {
    title: string;
    description: string;
    openImage: string;
    close: string;
    prev: string;
    next: string;
  };
  gallery: GalleryItem[];
  videosSection: {
    title: string;
    description: string;
  };
  videos: VideoItem[];
  giveSection: {
    title: string;
    description: string;
    donatePaypal: string;
    copyBankDetails: string;
    copiedAlert: string;
    note: string;
  };
  contactSection: {
    title: string;
    description: string;
    name: string;
    email: string;
    message: string;
    namePlaceholder: string;
    emailPlaceholder: string;
    messagePlaceholder: string;
    submit: string;
    success: string;
    error: string;
    note: string;
    emailSubjectPrefix: string;
    fromLabel: string;
  };
  footer: {
    connect: string;
    quickLinks: string;
    rightsReserved: string;
    upcomingWorship: string;
  };
  languagePrompt: {
    title: string;
    description: string;
    choose: string;
    languageNames: Record<LanguageCode, string>;
  };
};
