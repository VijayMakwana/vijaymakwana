export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  companyUrl: string;
  current?: boolean;
  highlights: string[];
  technologies: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  platform: "Android" | "Flutter" | "EPOS / Enterprise";
  downloads?: string;
  isPrivateEnterprise?: boolean;
  deploymentTarget?: string;
  playStoreUrl?: string;
  webUrl?: string;
  previewImage?: string;
  technologies: string[];
  highlights: string[];
}

export interface SkillGroup {
  category: string;
  skills: string[];
}

export const PERSONAL_INFO = {
  name: "Vijay Makwana",
  title: "Senior Mobile Engineer",
  headline: "Android • Kotlin • Jetpack Compose • Flutter • AI Agentic Engineering",
  location: "India",
  email: "makwanavijay153@gmail.com",
  experienceYears: "10+",
  avatarUrl: "/assets/vijay_profile.jpg",
  shortBio:
    "Senior Mobile Engineer with 10+ years of experience architecting high-scale Android applications, cross-platform Flutter products, and AI agentic developer workflows. Specialized in Jetpack Compose, modular architecture, offline-first distributed systems, and enterprise POS hardware integration.",
  longBio:
    "Over the past decade, I've designed and delivered mission-critical applications ranging from consumer platforms with 10M+ downloads (Tira, GoFynd) to offline-first distributed systems running on EPOS smart devices across zero-connectivity highways (AbhiBus DriverApp). I combine deep mobile platform fundamentals with modern AI agentic developer environments (Claude Code & Codex across CLI & desktop apps, Jira/GitLab MCPs, branch-isolated task planning, autonomous CI/CD pipelines, and Android CLI simulator testing) for high-velocity, production-grade delivery.",
  socialLinks: {
    github: "https://github.com/vijaymakwana",
    linkedin: "https://www.linkedin.com/in/vijay-makwana1511",
    stackoverflow: "https://stackoverflow.com/users/5746245/vijay-makwana",
    email: "mailto:makwanavijay153@gmail.com",
  },
  education: {
    degree: "B.E. in Information Technology",
    institution: "Vishwakarma Government Engineering College, Ahmedabad",
    period: "2012 – 2016",
  },
};

export const QUICK_STATS = [
  { value: "10+", label: "Years Experience" },
  { value: "10M+", label: "Consumer Installs" },
  { value: "25+", label: "Apps Delivered" },
  { value: "4", label: "Companies" },
];

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: "abhibus-driverapp",
    title: "AbhiBus DriverApp",
    tagline: "Enterprise Offline-First Platform on EPOS Smart Hardware",
    description:
      "A private enterprise mobility platform built for intercity bus operators and drivers, deployed on EPOS handheld smart terminals. Operates through zero-connectivity highway corridors with built-in thermal printer ticket issuance, NFC/EMV Tap-to-Pay card payments, UPI integration, and cryptographic transaction durability.",
    platform: "EPOS / Enterprise",
    isPrivateEnterprise: true,
    deploymentTarget: "EPOS Enterprise Store",
    webUrl: "https://www.abhibus.com/",
    technologies: [
      "Kotlin",
      "Jetpack Compose",
      "MVI Architecture",
      "EPOS SDK",
      "Thermal Printer SDK",
      "Tap-to-Pay & UPI",
      "AndroidKeyStore (AES-GCM/RSA)",
      "Room",
      "WorkManager",
      "MQTT",
      "Firestore",
      "Hilt",
    ],
    highlights: [
      "Modular architecture backed by automated unit tests and strict MVI unidirectional data flow.",
      "Custom hardware integration: Thermal receipt printing for instant cash/card tickets and NFC Tap-to-Pay EMV transactions.",
      "Multi-mode payment pipeline integrating Cash, UPI QR, and card swipes with idempotent backend reconciliation.",
      "Dual cryptographic durability: Room database encrypted with AES-GCM and secondary RSA-encrypted recovery journal in Firestore.",
      "Sub-second presence via MQTT and live booking/fare stream updates via Firestore listeners.",
    ],
    previewImage: "/assets/storeos1.jpg",
  },
  {
    id: "tira-beauty",
    title: "Tira: Online Beauty Shopping",
    tagline: "Reliance Retail's Flagship Omnichannel E-Commerce Platform",
    description:
      "High-scale luxury beauty shopping platform built from scratch. Features seamless product discovery, custom cart workflows, ModiFace AR Virtual Try-On (VTO), and Juspay payment integration across 10M+ downloads with a 99.8% crash-free rate.",
    platform: "Android",
    downloads: "10M+ Installs",
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.ril.tira&hl=en-IN",
    webUrl: "https://www.tirabeauty.com/",
    technologies: [
      "Kotlin",
      "Clean Architecture",
      "MVVM",
      "Coroutines",
      "Dagger 2",
      "Juspay SDK",
      "ModiFace AR SDK",
    ],
    highlights: [
      "Led Android engineering team of 7 developers to architect and build the app from ground up to national launch.",
      "Integrated ModiFace Virtual Try-On (VTO) SDK for live camera-based AR makeup simulation.",
      "Built resilient Juspay payment checkout pipeline with seamless intent fallback and 99.8% crash-free rate.",
    ],
    previewImage: "/assets/tira1.jpg",
  },
  {
    id: "pixelbin-ai",
    title: "PixelBin: AI Photo Editor",
    tagline: "AI-Powered Creative Suite with Custom Canvas & Isolates",
    description:
      "High-performance photo editing application built with Flutter. Features AI background removal, generative fill, watermark eraser, and real-time multi-layer photo adjustments optimized with Dart Isolates and native Method Channels.",
    platform: "Flutter",
    playStoreUrl: "https://play.google.com/store/apps/details?id=io.pixelbin.app",
    webUrl: "https://www.pixelbin.io/",
    technologies: [
      "Flutter",
      "Dart",
      "BLoC",
      "Dart Isolates",
      "CustomPainter Canvas",
      "Native Method Channels",
    ],
    highlights: [
      "Reduced CPU image processing latency by 40% using background Dart Isolates for matrix transformations.",
      "Engineered hardware-accelerated custom canvas renderer delivering smooth 60 FPS and <16ms frame times.",
      "Bridged native Android/iOS camera hardware pipelines and bitmap memory buffers via Method Channels.",
    ],
    previewImage: "/assets/pixelbin1.jpg",
  },
  {
    id: "fynd-storeos",
    title: "Fynd Store OS",
    tagline: "Omnichannel POS & Retail Store Management Platform",
    description:
      "Enterprise retail store management application empowering staff with endless aisle capabilities, omnichannel order fulfillment, instant barcode inventory lookups, and tablet-optimized Compose interfaces with 25% faster rendering.",
    platform: "Android",
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.fynd.pos&hl=en-IN",
    technologies: [
      "Kotlin",
      "Jetpack Compose",
      "Multi-Module",
      "Hilt",
      "Tablet UI",
      "Hardware Scanning",
    ],
    highlights: [
      "Boosted UI rendering performance by 25% by migrating catalog and cart modules to Jetpack Compose.",
      "Integrated handheld barcode scanners and thermal receipt printers for fast retail checkout.",
      "Built responsive master-detail layouts optimized for both mobile and in-store tablet stands.",
    ],
    previewImage: "/assets/storeos2.jpg",
  },
  {
    id: "gofynd",
    title: "GoFynd Shopping",
    tagline: "Curated Fashion E-Commerce Destination",
    description:
      "Consumer e-commerce destination integrated with the Fynd Development Kit (FDK) to power live catalog sync, cart persistence, and seamless payments for 10M+ users.",
    platform: "Android",
    downloads: "10M+ Installs",
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=co.go.fynd&hl=en-IN",
    technologies: ["Kotlin", "MVVM", "Hilt", "Coroutines", "Razorpay SDK", "FDK"],
    highlights: [
      "Refactored legacy monolith into clean MVVM architecture with Kotlin Coroutines and Jetpack components.",
      "Integrated updated Fynd Development Kit (FDK) across Cart, Auth, PLP, and Order management.",
    ],
    previewImage: "/assets/fynd1.jpg",
  },
  {
    id: "dealersocket-crm",
    title: "DealerSocket CRM",
    tagline: "Automotive Enterprise Mobile Sales Platform",
    description:
      "High-volume automotive CRM enabling dealership sales teams to scan VINs, manage leads, schedule appointments, and communicate with customers on the go, serving 10,000+ daily active users.",
    platform: "Android",
    downloads: "10K+ DAU",
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.dealersocket.crm&hl=en-IN",
    technologies: [
      "Kotlin",
      "Coroutines",
      "RxJava",
      "Koin",
      "JUnit",
      "Mockito",
      "Espresso",
    ],
    highlights: [
      "Implemented Chat and Appointment modules supporting 10,000+ daily active dealership professionals.",
      "Built comprehensive automated test suites with JUnit, Koin, and Mockito ensuring high stability.",
    ],
    previewImage: "/assets/ds1.jpg",
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "abhibus",
    company: "AbhiBus",
    role: "Senior Software Engineer II (Mobile)",
    period: "Jan 2026 – Present",
    location: "Hyderabad, India",
    companyUrl: "https://www.abhibus.com/",
    current: true,
    highlights: [
      "Architected and developed a modular Android application for intercity bus operators and drivers using **Kotlin, Jetpack Compose, MVI, and Hilt** (automated unit tests).",
      "Targeted and deployed to **EPOS handheld smart terminals**, integrating built-in thermal printer SDK, NFC/EMV Tap-to-Pay card payments, dynamic UPI, and cash collection.",
      "Designed an **offline-first trip execution engine** with Room and WorkManager for zero-connectivity highway corridors with ordered replay and **AES-GCM/RSA cryptographic durability**.",
      "Employed **AI agentic workflows (Claude Code & Codex CLI/Desktop)**: decomposed features into modular subtasks, planned and reviewed implementation specs, and executed in branch-isolated environments.",
      "Built **autonomous GitLab CI/CD pipelines** (test matrix, coverage, lints, release builds, **Firebase App Distribution**) and **Android CLI simulator testing** with **Jira & GitLab MCPs**.",
    ],
    technologies: [
      "Kotlin",
      "Jetpack Compose",
      "MVI",
      "Claude Code (CLI & Desktop)",
      "Codex (CLI & Desktop)",
      "Jira & GitLab MCPs",
      "GitLab CI/CD",
      "Firebase App Distribution",
      "Android CLI Simulator Testing",
      "EPOS SDK",
      "Thermal Printer SDK",
      "Room (AES-GCM)",
      "WorkManager",
      "MQTT",
      "Firestore",
      "Hilt",
      "Turbine",
      "Sentry",
    ],
  },
  {
    id: "fynd",
    company: "Fynd (Jio-Fynd)",
    role: "SDE II",
    period: "Apr 2021 – May 2025",
    location: "Mumbai, India",
    companyUrl: "https://www.fynd.com/",
    highlights: [
      "Architected and developed the **[Tira beauty app](https://play.google.com/store/apps/details?id=com.ril.tira&hl=en-IN)** from scratch (**10M+ downloads**, **99.8% crash-free rate**) using Kotlin, MVVM, Dagger 2, Juspay SDK, and ModiFace AR Virtual Try-On.",
      "Built and shipped **[PixelBin](https://play.google.com/store/apps/details?id=io.pixelbin.app)** (AI photo editor) using **Flutter, BLoC, and Dart Isolates**—reducing CPU image processing latency by **40%** (<16ms frame times).",
      "Modernized **[Fynd Store OS](https://play.google.com/store/apps/details?id=com.fynd.pos&hl=en-IN)** retail platform using **Jetpack Compose & multi-module architecture**, boosting rendering performance by **~25%** across tablet and mobile.",
      "Integrated Fynd Development Kit (FDK) into **[GoFynd](https://play.google.com/store/apps/details?id=co.go.fynd&hl=en-IN)** (**10M+ user retail ecosystem**), powering live catalog sync, cart persistence, and checkout.",
    ],
    technologies: [
      "Kotlin",
      "Jetpack Compose",
      "Flutter",
      "Dart",
      "BLoC",
      "Isolates",
      "Dagger 2 / Hilt",
      "Clean Architecture",
      "Juspay SDK",
      "ModiFace AR",
    ],
  },
  {
    id: "recro",
    company: "Recro / Recrosoft",
    role: "Senior Android Engineer",
    period: "Aug 2020 – Mar 2021",
    location: "Bangalore, India",
    companyUrl: "https://recro.io/",
    highlights: [
      "Implemented Chat and Appointment modules for **[DealerSocket CRM](https://play.google.com/store/apps/details?id=com.dealersocket.crm&hl=en-IN)** using Kotlin, MVVM, and Coroutines, supporting **10,000+ daily active users**.",
      "Built Udaan's Checklist Management application using Kotlin, Jetpack Compose, and Algolia search indexing.",
      "Authored comprehensive unit and instrumentation test suites with **JUnit, Koin, and Mockito** achieving high regression confidence.",
    ],
    technologies: [
      "Kotlin",
      "Jetpack Compose",
      "Coroutines",
      "RxJava",
      "Koin",
      "MVVM",
      "JUnit",
      "Mockito",
    ],
  },
  {
    id: "inexture",
    company: "Inexture Solutions",
    role: "Senior Android Engineer",
    period: "Aug 2016 – Jul 2020",
    location: "Ahmedabad, India",
    companyUrl: "https://www.inexture.com/",
    highlights: [
      "Developed multiple production Android applications including Helpr, GTPL Buzz, Peoplenect, and ProTeen with offline Room caching, Retrofit networking, Google Maps clustering, and ExoPlayer streaming.",
      "Engineered robust local caching, Retrofit API networking, Google Maps clustering, and ExoPlayer streaming.",
    ],
    technologies: [
      "Android SDK",
      "Java & Kotlin",
      "Retrofit",
      "Room",
      "Google Maps Clustering",
      "ExoPlayer",
      "MVVM",
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Languages & Mobile Platforms",
    skills: ["Kotlin", "Dart", "Java", "TypeScript", "Android SDK", "Flutter SDK"],
  },
  {
    category: "Android & UI Development",
    skills: [
      "Jetpack Compose",
      "Coroutines & Flow",
      "StateFlow / SharedFlow",
      "Room Database",
      "WorkManager",
      "CameraX",
      "ML Kit",
    ],
  },
  {
    category: "Architecture & Systems",
    skills: [
      "MVI Architecture",
      "Clean Architecture",
      "Modular Architecture",
      "Offline-First Systems",
      "Hilt / Dagger 2",
      "SOLID Principles",
    ],
  },
  {
    category: "AI Agentic Workflows",
    skills: [
      "Claude Code (CLI & Desktop)",
      "Codex (CLI & Desktop)",
      "Jira MCP & GitLab MCP",
      "Subtask Decomposition & Plan Review",
      "Branch-Isolated Execution",
      "Android CLI Simulator Skills",
    ],
  },
  {
    category: "DevOps & Autonomous CI/CD",
    skills: [
      "Autonomous GitLab CI/CD",
      "Firebase App Distribution",
      "Automated Release Builds",
      "Linter & Static Analysis Gates",
      "Code Coverage Reporting",
    ],
  },
  {
    category: "EPOS Hardware & Payments",
    skills: [
      "EPOS Devices & Smart Terminals",
      "Thermal Printer SDK",
      "Tap-to-Pay / NFC / EMV",
      "UPI & Dynamic QR",
    ],
  },
  {
    category: "Testing & Quality Assurance",
    skills: [
      "Automated Unit Tests",
      "Turbine (Flow Testing)",
      "Robolectric",
      "MockWebServer",
      "Android CLI Simulator Testing",
      "Sentry & Crashlytics",
    ],
  },
];
