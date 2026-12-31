/**
 * All of the site's copy lives here, so it can be edited without touching
 * any component. Anything marked TODO is a placeholder to confirm.
 */

export const site = {
  name: "Harun Onur",
  url: "https://harunonur.com",
  role: "Software & Data Engineer",
  location: "İzmir, Türkiye",
  email: "harunonur.ho@gmail.com", // TODO: confirm this is the address to show publicly
  resume: "/Personal Resume.pdf", // TODO: replace with an up-to-date CV (current one is from Nov 2024)
  title: "Harun Onur · Software & Data Engineer",
  description:
    "Harun Onur is a software and data engineer in İzmir, Türkiye, building SaaS products with Next.js, Supabase and Go, and enterprise data platforms on Azure Synapse and Databricks.",
  keywords: [
    "Harun Onur",
    "software engineer",
    "data engineer",
    "full-stack developer",
    "Next.js developer",
    "Supabase",
    "Azure Synapse",
    "Databricks",
    "Go",
    "Flutter",
    "İzmir",
    "Türkiye",
    "yazılım mühendisi",
    "veri mühendisi",
  ],
  image: "/pp.jpg",
  school: { name: "Izmir University of Economics", url: "https://www.ieu.edu.tr" },
  knowsAbout: [
    "Software engineering",
    "Data engineering",
    "Next.js",
    "React",
    "TypeScript",
    "Supabase",
    "PostgreSQL",
    "Go",
    "Azure Synapse Analytics",
    "Databricks",
    "Apache Spark",
    "Flutter",
    "Power Automate",
  ],
  updated: "2027-01-01",
  socials: [
    { label: "GitHub", href: "https://github.com/haro3535", handle: "haro3535" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/harunonur/", handle: "in/harunonur" },
  ],
};

export const hero = {
  eyebrow: "Software & Data Engineer · İzmir, Türkiye",
  title: ["I build products", "end to end."],
  lead: "From the data pipeline to the screen in your hand. I design and ship multi-tenant SaaS, POS and mobile apps, and lead development on an enterprise data monitoring platform.",
  status: "Currently building Smart Menü and RESpos",
};

export const about = {
  paragraphs: [
    "I'm Harun, a computer engineer who likes owning a problem from the first schema to the last pixel. My day job is data engineering: pipelines, monitoring and automation for a multinational enterprise, where I lead development of a global data monitoring application.",
    "Outside of that I co-build products with a small team under OverfitSoft: a QR menu platform for restaurants, a POS and waiter app, and mobile apps on iOS and Android. I care about clean data models, secure defaults and shipping things people actually use.",
    "Away from the keyboard I swim (two silver medals in İzmir), play guitar, and keep a long-standing plan to build a model jet engine one day.",
  ],
  focus: [
    {
      title: "Product engineering",
      body: "Next.js App Router, Supabase and Postgres, multi-tenant auth with row-level security, Vercel.",
    },
    {
      title: "Data engineering",
      body: "Azure Synapse, Databricks and Spark pipelines, data quality monitoring, Power Automate workflows.",
    },
    {
      title: "Mobile & systems",
      body: "Flutter apps on iOS and Android, Go services, ESP32 and MQTT for connected devices.",
    },
  ],
};

export type Experience = {
  role: string;
  org: string;
  period: string;
  place?: string;
  points: string[];
};

export const experience: Experience[] = [
  {
    role: "Data Engineer",
    org: "Enterprise IT & data services", // TODO: company name if you want it shown
    period: "Jul 2025 — Present",
    place: "İzmir · Hybrid",
    points: [
      "Lead developer of a global data monitoring application used across regional teams.",
      "Build and maintain data pipelines on Azure Synapse and Databricks for projects across Türkiye, the Middle East and Africa.",
      "Automate business processes with Power Automate and support in-house IT.",
    ],
  },
  {
    role: "Co-founder & Software Engineer",
    org: "OverfitSoft",
    period: "2025 — Present", // TODO: confirm start year
    place: "Team of four",
    points: [
      "Architecture and backend for Smart Menü, a multi-tenant digital menu SaaS on Next.js and Supabase.",
      "Restaurant POS (RESpos) with a Go and PostgreSQL backend and a mobile waiter app.",
      "Release pipeline for iOS and Android apps: TestFlight, Google Play testing, Sign in with Apple.",
    ],
  },
  {
    role: "Full-stack Web Developer Intern",
    org: "Uzser Bilişim",
    period: "Jul — Aug 2024",
    place: "İzmir",
    points: ["Built web pages with ASP.NET Core and C# using MVC and layered architecture."],
  },
];

export const education = {
  degree: "B.Sc. Computer Engineering",
  school: "Izmir University of Economics",
  period: "2021 — 2025", // TODO: confirm graduation year
  extra: "HarvardX CS50x certificate (2024)",
};

export type Project = {
  name: string;
  tagline: string;
  body: string;
  highlights: string[];
  stack: string[];
  status: string;
  href?: string;
};

export const featured: Project[] = [
  {
    name: "Smart Menü",
    tagline: "QR-based digital menus for cafes and restaurants",
    body: "A multi-tenant SaaS where a business can run several brands and branches, each with its own multilingual menu behind a QR code.",
    highlights: [
      "Firm → brand → branch data model, isolated with Postgres row-level security",
      "SEO-friendly menu URLs built from brand, city and district",
      "Privacy-first menu analytics with no personal data on diners",
    ],
    stack: ["Next.js", "Supabase", "PostgreSQL", "Vercel"],
    status: "In development",
  },
  {
    name: "RESpos",
    tagline: "Point of sale and waiter app for restaurants",
    body: "Restaurant integrated systems: table orders taken on a phone, sent to a local backend and closed at the till.",
    highlights: [
      "Go and PostgreSQL backend that runs on site or in the cloud",
      "Mobile waiter app for iOS and Android",
      "E-invoice integration on the roadmap",
    ],
    stack: ["Go", "PostgreSQL", "Flutter", "DigitalOcean"],
    status: "Pilot",
  },
  {
    name: "Data monitoring platform",
    tagline: "Enterprise data quality, at a glance",
    body: "A global application that watches data flows across regions and surfaces issues before they reach reports. I lead its development.",
    highlights: [
      "Pipelines on Azure Synapse and Databricks",
      "Automated alerts and workflows with Power Automate",
      "Used by teams across several regions",
    ],
    stack: ["Azure Synapse", "Databricks", "Spark", "Power Automate"],
    status: "In production",
  },
  {
    name: "Noteasy",
    tagline: "Notes for iOS and Android",
    body: "A cross-platform note-taking app with accounts, sync and Sign in with Apple, built with a small team.",
    highlights: [
      "Supabase auth and storage with Apple and email sign-in",
      "Shipping through TestFlight and Google Play testing",
    ],
    stack: ["Flutter", "Dart", "Supabase"],
    status: "Beta",
  },
];

export const more: Project[] = [
  {
    name: "GRAID",
    tagline: "Connected sensor system",
    body: "ESP microcontrollers publish temperature, humidity and soil moisture over MQTT to a Flutter app.",
    highlights: [],
    stack: ["Flutter", "ESP32", "MQTT"],
    status: "Open source",
    href: "https://github.com/haro3535/graid_app",
  },
  {
    name: "Dino Marker",
    tagline: "Chrome extension",
    body: "Highlight text on any web page, with colour and opacity controls that persist between visits.",
    highlights: [],
    stack: ["JavaScript", "Chrome APIs", "Tailwind"],
    status: "Open source",
    href: "https://github.com/haro3535/Chrome-Extension",
  },
  {
    name: "Cupid Sniper",
    tagline: "iOS app", // TODO: one line on what it is
    body: "A Flutter app for iOS, released to testers through TestFlight.",
    highlights: [],
    stack: ["Flutter", "iOS"],
    status: "TestFlight",
  },
  {
    name: "Dev4AI",
    tagline: "Desk occupancy tracker",
    body: "Tracks which study desks are in use and for how long, with a Django API and a React front end.",
    highlights: [],
    stack: ["Django", "React", "SQLite"],
    status: "Open source",
    href: "https://github.com/haro3535/Dev4AI",
  },
  {
    name: "Syllabus versioning",
    tagline: "Desktop app, team project",
    body: "Create, compare and version university course syllabi, with import and export.",
    highlights: [],
    stack: ["Java", "Gradle"],
    status: "University",
    href: "https://github.com/egedenizz/SE302-syllabusApp",
  },
  {
    name: "Offline dictionary",
    tagline: "Desktop app, team project",
    body: "Search, add and edit words and their synonyms without an internet connection.",
    highlights: [],
    stack: ["Java", "Gradle"],
    status: "University",
    href: "https://github.com/haro3535/CE-216",
  },
];

export const stack: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["TypeScript", "Go", "Python", "SQL", "Dart", "Java", "C#"] },
  { group: "Web", items: ["Next.js", "React", "Node.js", "Tailwind CSS", "ASP.NET Core"] },
  { group: "Data", items: ["PostgreSQL", "Supabase", "Azure Synapse", "Databricks", "Spark"] },
  { group: "Mobile & IoT", items: ["Flutter", "ESP32", "MQTT"] },
  { group: "Delivery", items: ["Vercel", "GitHub Actions", "DigitalOcean", "Power Automate"] },
];
