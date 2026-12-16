/*
 * data.js — Central data store for the portfolio.
 * All content lives here so it's trivial to update.
 * Populated from Kareem Essam's CV (December 2026).
 */

const withBase = (fileName) =>
  `${import.meta.env.BASE_URL}${fileName.replace(/^\/+/, "")}`;

export const personalInfo = {
  initials: "KE",
  name: "Kareem Essam",
  location: "Cairo, Egypt",
  headline: "Software Engineer",
  photo: withBase("mee.jpg"),
  roles: ["Software Engineer", "Full-Stack Developer", "Backend Engineer", "Next Hokage"],
  summary:
    "Software engineer who builds products end to end — from web and mobile interfaces through APIs, data and deployment. I ship production software at Pixalab AI, founded Yaretny.me, and have released client apps on Google Play and the App Store.",
  closingQuote:
    "I debug for fun, ship on optimism, and call it character development.",
  resumeLink: withBase("KareemEssamCv.pdf"),
  email: "kareemessam.me@gmail.com",
  phone: "+20 1554158037",
  github: "https://github.com/kareemessam09",
  linkedin: "https://linkedin.com/in/kareemessam09",
  medium: "https://medium.com/@kareemessam.me",
  website: "https://kareemessam.dev",
  yaretny: "https://yaretny.me",
};

export const navLinks = [
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#work" },
  { label: "Blog", href: "#blog" },
  { label: "Contact", href: "#contact" },
];

export const experience = [
  {
    title: "Software Engineer",
    company: "Pixalab AI",
    location: "Remote",
    period: "Jul 2026 – Present",
    stack: ["Kotlin", "Jetpack Compose", "NestJS", "Node.js", "AWS"],
    bullets: [
      "Ship production features across the stack: Kotlin and Jetpack Compose on the client, NestJS and Node.js on the backend.",
      "Build REST APIs and deploy and operate services on cloud infrastructure, including AWS.",
      "Implement MVVM presentation logic with Retrofit, Flow and Coroutines, working in Agile with Git, code reviews and unit tests.",
    ],
  },
  {
    title: "Founder and Developer",
    company: "Yaretny.me",
    link: "https://yaretny.me",
    period: "Present",
    stack: ["Next.js", "React", "TypeScript", "Tailwind", "Spring Boot", "PostgreSQL"],
    bullets: [
      "Designed and built the product end to end: an Arabic platform where contributors publish a mistake or a decision and what they wish they had done instead, across tracks such as code and learning, freelance and business, design and product, and work and career, with publishing by name, masked or anonymous after a review step.",
      "Built the web app and backend, and run the service on self-managed server infrastructure with self-hosted analytics.",
    ],
  },
  {
    title: "Full-Stack Developer",
    company: "Freelance",
    location: "Remote",
    period: "Jan 2025 – Present",
    clients: [
      {
        name: "Bolbol",
        note: "Multi-branch salon management platform",
        period: "Present",
        stack: ["Next.js", "TypeScript", "PostgreSQL backend"],
        bullets: [
          "Built a multi-branch salon management platform serving 11 branches with role-based access for super admin, branch manager, cashier, technician and partner.",
          "Shipped a cashier app and a client mobile app on one shared backend.",
          "Modeled per-staff salary and commission terms feeding payroll, plus financial reporting by day, week, month and custom date range with profit calculated from revenue minus staff cost and expenses.",
          "Built a service and package catalog with promotions.",
        ],
      },
      {
        name: "Rahim",
        note: "Home-nursing app: request a nurse to come to your home",
        period: "Present",
        stack: ["Kotlin", "Node.js"],
        bullets: [
          "Built the order workflow across the Kotlin client and Node.js backend, and owned server deployment.",
        ],
      },
      {
        name: "Besor3a Ecosystem",
        note: "Four-role delivery and e-commerce platform for Al-Salhia Al-Jadida",
        period: "Present",
        stack: ["Flutter", "Node.js"],
        links: [
          {
            label: "Google Play",
            href: "https://play.google.com/store/apps/details?id=com.kareem09.besor3a",
          },
        ],
        bullets: [
          "Engineered a single Flutter app with four roles (Client, Seller, Driver, Admin), role-based routing, and authentication against a shared Node.js REST backend.",
          "Built real-time logistics flows: live order tracking, driver dispatch and push notifications, syncing order state across all four roles.",
          "Implemented catalog browsing, seller media uploads, cart and checkout flows with offline-tolerant caching for low-bandwidth networks.",
          "Managed the Google Play release: app signing, store listing compliance and staged rollout.",
        ],
      },
    ],
  },
];

export const education = [
  {
    school: "Suez Canal University",
    degree: "Bachelor of Computers and Informatics",
    gpa: "3.4/4.0",
    period: "2022 – Jul 2026",
    location: "Ismailia, Egypt",
    notes: [
      "Coursework: data structures and algorithms, operating systems, databases, computer networks, software engineering.",
      "Deloitte Innovation Hub (DIH) mentorship program.",
    ],
  },
  {
    school: "Ismailia STEM School",
    degree: "High-level Education",
    gpa: "3.8",
    period: "2019 – 2022",
    location: "Ismailia, Egypt",
  },
];

export const certifications = [
  {
    title: "Digital Egypt Pioneers Initiative (DEPI)",
    detail: "Program",
  },
  {
    title: "GreenHack Hackathon",
    detail: "Finalist",
  },
  {
    title: "Google Developer Student Clubs",
    detail: "Instructor, 2024: Mobile Development Fundamentals",
  },
];

/*
 * Projects are ordered the way the CV orders them: the first three are the
 * featured set, the rest sit under "also built".
 */
export const projects = [
  {
    title: "GitMatch",
    year: "2026",
    category: "KMP · Backend",
    featured: true,
    summary:
      "A developer networking product built on one shared business-logic layer, backed by a secured REST API.",
    details: [
      "Architected a shared Kotlin Multiplatform business logic layer consumed by the Android and iOS clients.",
      "Built the REST backend in Spring Boot with Spring Security, JWT authentication and PostgreSQL.",
    ],
    tags: ["Kotlin Multiplatform", "Compose Multiplatform", "Spring Boot", "PostgreSQL", "Docker"],
    links: [
      { label: "GitHub", href: "https://github.com/kareemessam09/GitMatch" },
    ],
  },
  {
    title: "GeoQuest",
    year: "2026",
    category: "Geospatial · Mobile",
    featured: true,
    summary:
      "A location-based treasure hunt product where the map itself triggers what happens next.",
    details: [
      "Built an interactive location-based treasure hunt app using the Geofencing API to trigger proximity-based events on OpenStreetMap tiles with no API keys.",
      "Structured the codebase with Hilt dependency injection and Clean Architecture.",
    ],
    tags: ["Kotlin", "Jetpack Compose", "Hilt", "OSMdroid SDK", "Geofencing API"],
    links: [
      { label: "GitHub", href: "https://github.com/kareemessam09/GeoQuest" },
    ],
  },
  {
    title: "Openship",
    year: "2026",
    category: "KMP · Dev tooling",
    featured: true,
    summary:
      "An unofficial cross-platform client for the Openship deployment platform: logs, server monitoring, redeploy and rollback.",
    details: [
      "Built an unofficial Kotlin Multiplatform client for the Openship deployment platform with SSE logs and server monitoring.",
      "Wired redeploy and rollback through an MCP client with runtime tool discovery, and shipped v0.2.0 through a CI pipeline.",
    ],
    tags: ["Kotlin Multiplatform", "Compose Multiplatform", "Ktor", "Koin"],
    links: [
      { label: "GitHub", href: "https://github.com/kareemessam09/Openship-App" },
    ],
  },
  {
    title: "Besor3a Ecosystem",
    year: "2025",
    category: "Flutter · Node.js",
    featured: false,
    summary:
      "A four-role delivery and e-commerce platform for clients, sellers, drivers and admins, with real-time order tracking on a shared Node.js backend. Live on Google Play and the App Store with 52+ active users.",
    tags: ["Flutter", "Node.js", "Firebase", "Google Play", "App Store"],
    links: [
      {
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.kareem09.besor3a",
      },
    ],
  },
  {
    title: "BankMessagesTokenizer",
    year: "2025",
    category: "On-device ML · Kotlin",
    featured: false,
    summary:
      "A Kotlin library that pulls bank, card, amount, date, merchant and transaction-type entities out of Arabic and English banking messages, with a BERT model through ONNX Runtime and rule-based post-processing. Measured at 90.5% extraction accuracy.",
    tags: ["Kotlin", "ONNX Runtime", "BERT"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/kareemessam09/BankMessagesTokenizer",
      },
    ],
  },
  {
    title: "Gymify",
    year: "2025",
    category: "Mobile · AI",
    featured: false,
    summary:
      "A fitness product delivering personalized workout plans with AI recommendations, backed by MVVM, reactive Flow state and offline-first caching.",
    tags: ["Kotlin", "Jetpack Compose", "Room", "MVVM", "OpenAI API"],
    links: [
      { label: "GitHub", href: "https://github.com/kareemessam09/Gymify" },
    ],
  },
  {
    title: "Conan",
    year: "2025",
    category: "Mobile · Productivity",
    featured: false,
    summary:
      "A digital wellness product for productivity through content monitoring, with 96% detection accuracy using the Accessibility framework for real-time analysis.",
    tags: ["Kotlin", "Jetpack Compose", "WorkManager", "DataStore"],
    links: [
      { label: "GitHub", href: "https://github.com/kareemessam09/Conan" },
    ],
  },
];

export const skills = {
  backend: ["NestJS", "Node.js", "PostgreSQL", "Spring Boot", "REST APIs", "JWT", "Docker"],
  languages: ["TypeScript", "JavaScript", "SQL", "Kotlin", "Java", "Dart", "Python"],
  mobile: [
    "Jetpack Compose",
    "Kotlin Multiplatform (KMP)",
    "Compose Multiplatform",
    "Flutter",
    "Android SDK",
    "MVVM",
    "MVI",
    "Hilt",
    "Coroutines",
    "Flow",
    "Room",
    "Retrofit",
    "WorkManager",
    "DataStore",
    "Next.js",
    "React",
    "Tailwind",
  ],
  tools: ["Git/GitHub", "Gradle", "Android Studio", "Firebase", "ONNX Runtime", "JUnit"],
  spoken: ["Arabic (Native)", "English (B2+)"],
};

export const blogs = [
  {
    title: "From XML to Pixels: The UI Rendering Pipeline (Part 3)",
    date: "Feb 2026",
    summary:
      "A deep dive into how the Android graphics subsystem turns a tree of Kotlin objects into a smooth 60 FPS animation using DisplayLists and the GPU.",
    medium_link: "https://medium.com/@kareemessam.me/from-xml-to-pixels-the-ui-rendering-pipeline-part-3-bbfd257215d8",
    readTime: "10 min read",
  },
  {
    title: "From Icon Click to onCreate: The Zygote Process & App Startup (Part 2)",
    date: "Jan 2026",
    summary:
      "Exploring the genius behind the Zygote process and why Android doesn't just 'open' your app, but clones it for maximum efficiency.",
    medium_link: "https://medium.com/@kareemessam.me/from-icon-click-to-oncreate-the-zygote-process-app-startup-part-2-bbc3e2c96a31",
    readTime: "9 min read",
  },
  {
    title: "From Kotlin Code to APK: What Actually Happens When You Press “Run” (Part 1)",
    date: "Dec 2025",
    summary:
      "Demystifying the Android Build Process—from Frontend Compilation and Dexing with D8 to Code Shrinking and Obfuscation with R8.",
    medium_link: "https://medium.com/@kareemessam.me/from-kotlin-code-to-apk-what-actually-happens-when-you-press-run-part-1-88aaded04719",
    readTime: "12 min read",
  },
  {
    title: "Why C Makes You Take Out the Garbage Yourself!",
    date: "Jun 2025",
    summary:
      "An engineering perspective on memory management, manual allocation, and the clever algorithms designed to prevent nasty leaks.",
    medium_link: "https://medium.com/@kareemessam.me/why-c-makes-you-take-out-the-garbage-yourself-7df19030bbe5",
    readTime: "6 min read",
  },
];
