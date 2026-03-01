import { SiteContent } from "./types";

const today = new Date();
const toISO = (d: Date) => d.toISOString();

export const en: SiteContent = {
  locale: "en-IN",
  church: {
    name: "ZDMF (Zion Deaf Ministry Fellowship) Church",
    shortName: "ZDMF Church",
    tagline: "Faith that speaks through Hands",
    mission:
      "We exist to glorify God by making disciples of Jesus Christ, welcoming the Deaf community and all people into a life of worship, fellowship, and service.",
    aboutIntro: "",
    aboutContent: [
      "Zion Deaf Ministry Fellowship is a Christ-centered Deaf ministry in South India, faithfully serving the Deaf community for more than 28 years, sustained only by God’s grace and provision. This ministry stands as a testimony to God’s faithfulness, established and continued without any foreign support, but solely through trust in the Lord.",
      "In 1998, God called His servant, Paul Thomas Gangatharan, from Andhra Pradesh to Rajapalayam, Tamil Nadu, with a divine burden to serve Deaf people. By faith and obedience, he left everything behind along with his family and stepped into God’s calling. With no human assurance, but complete trust in God’s guidance, he began this ministry to share the Gospel of Jesus Christ with the Deaf community through sign language.",
      "What began as a small step of faith in Rajapalayam gradually expanded according to God’s plan. The ministry reached Deaf communities in Tuticorin, Tirunelveli, Sivakasi and Rameshwaram, bringing spiritual growth, fellowship, and hope. The Lord also opened doors beyond Tamil Nadu to nearby regions including Bangalore in Karnataka and Dharmavaram in Andhra Pradesh.",
      "Through the years, Zion Deaf Ministry Fellowship has remained committed to its mission of proclaiming the Gospel, nurturing Deaf believers, and building a strong Deaf Christian community. Today, by God’s continued grace, the ministry has extended its reach globally through YouTube and online platforms, sharing God’s Word with Deaf people around the world in sign language.",
      "This ministry stands as a living testimony that when God calls, He provides, sustains, and fulfills His purpose. All glory belongs to God alone for His faithfulness over the past 28+ years, and we continue forward in faith, serving the Deaf for His glory.",
    ],
    aboutMore: "More",
    aboutLess: "Less",
    headPastorsTitle: "Head Pastor (All Locations)",
    locationPastorsTitle: "Pastors by Location (4 Churches)",
    leadershipFocusLabel: "Leadership Focus",
    headPastors: [
      {
        name: "Pr. Paul Thomas",
        role: "Head Pastor",
        experience: "28+ years exp",
        focus: "Vision, leadership development, Pastoral care, family ministry, and outreach.",
        bio: "Pastor Paul Thomas oversees all ZDMF locations, asst. pastors, and leads church-wide discipleship strategy.",
      },
    ],
    locationPastors: [
      {
        locationId: "rajapalayam",
        locationName: "Rajapalayam",
        city: "Rajapalayam, TN",
        pastors: [
          { name: "Jeyachandran", role: "Assistant Pastor", experience: "" },
          { name: "Joshua (Kandhaswamy)", role: "Assistant Pastor", experience: "" },
          { name: "Mark (Kannan)", role: "Assistant Pastor", experience: "" },
        ],
      },
      {
        locationId: "bryant-nagar",
        locationName: "Tuticorin",
        city: "Tuticorin, TN",
        pastors: [
          { name: "David", role: "Assistant Pastor", experience: "" },
          { name: "Simson", role: "Assistant Pastor", experience: "" },
        ],
      },
      {
        locationId: "north-campus",
        locationName: "Bangalore",
        city: "Bengaluru, KA",
        pastors: [
          { name: "Pr. Andrew Paul", role: "Campus Pastor", experience: "9 years" },
          { name: "Siddaraju", role: "Assistant Pastor", experience: "" },
          { name: "Vijay Kumar", role: "Assistant Pastor", experience: "" },
        ],
      },
    ],
    socials: [
      { label: "Facebook", url: "https://facebook.com" },
      { label: "Instagram", url: "https://instagram.com" },
      { label: "YouTube", url: "https://www.youtube.com/@paulthomasgangatharan6566" },
    ],
  },
  nav: {
    about: "About",
    locations: "Locations",
    worship: "Worship",
    gallery: "Gallery",
    videos: "Videos",
    give: "Give",
    contact: "Contact",
  },
  hero: { give: "Give", contact: "Contact Us" },
  locationsSection: {
    title: "Locations",
    description: "Find a ZDMF gathering near you.",
    viewOnMaps: "View on Maps",
  },
  locations: [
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
  ],
  worshipSection: {
    title: "Upcoming Worship",
    description: "Join us for our next services and gatherings.",
    tba: "TBA",
    viewAllServices: "View all services",
  },
  events: [
    {
      id: "sun-service-1",
      date: toISO(new Date(today.getFullYear(), today.getMonth(), today.getDate() + 2, 10, 0)),
      title: "Sunday Worship Service",
      locationId: "bryant-nagar",
      description: "Join us for worship, word, and fellowship.",
    },
    {
      id: "midweek-1",
      date: toISO(new Date(today.getFullYear(), today.getMonth(), today.getDate() + 5, 19, 0)),
      title: "Midweek Gathering",
      locationId: "bryant-nagar",
    },
    {
      id: "sun-service-2",
      date: toISO(new Date(today.getFullYear(), today.getMonth(), today.getDate() + 9, 9, 0)),
      title: "Sunday Worship Service",
      locationId: "sivakasi",
    },
    {
      id: "youth-night",
      date: toISO(new Date(today.getFullYear(), today.getMonth(), today.getDate() + 12, 18, 30)),
      title: "Youth Night",
      locationId: "tirunelveli",
    },
  ],
  gallerySection: {
    title: "Gallery",
    description: "Moments from our gatherings.",
    openImage: "Open image",
    close: "Close",
    prev: "Prev",
    next: "Next",
  },
  gallery: Array.from({ length: 59 }, (_, index) => ({
    src: `/gallery/pdf/pdf-p${String(index + 1).padStart(2, "0")}-01.jpg`,
    alt: `ZDMF gallery photo ${index + 1}`,
  })),
  videosSection: {
    title: "Videos",
    description: "Watch recent sermons and worship moments.",
  },
  videos: [
    { id: "q99Cr7f32DM", title: "" },
    { id: "hqkmW2jQQOE", title: "" },
  ],
  giveSection: {
    title: "Give",
    description: "Your generosity advances the mission of Jesus through ZDMF Church.",
    donatePaypal: "Donate via PayPal",
    copyBankDetails: "Copy Bank/UPI Details",
    copiedAlert: "Giving details copied to clipboard.",
    note: "",
  },
  contactSection: {
    title: "Contact",
    description: "We’d love to hear from you.",
    name: "Name",
    email: "Email",
    message: "Message",
    namePlaceholder: "Your name",
    emailPlaceholder: "you@example.com",
    messagePlaceholder: "How can we help?",
    submit: "Send Message",
    success: "Thanks! Opening your email client…",
    error: "Please enter a valid name, email, and message.",
    note: "",
    emailSubjectPrefix: "Contact from",
    fromLabel: "From",
  },
  footer: {
    connect: "Connect",
    quickLinks: "Quick Links",
    rightsReserved: "All rights reserved.",
    upcomingWorship: "Upcoming Worship",
  },
  languagePrompt: {
    title: "Choose your language",
    description: "Please select your preferred language for this website.",
    choose: "Select language",
    languageNames: {
      en: "English",
      ta: "தமிழ்",
      te: "తెలుగు",
      hi: "हिन्दी",
    },
  },
};
