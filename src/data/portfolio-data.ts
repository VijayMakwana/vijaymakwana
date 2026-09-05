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

export interface PlatformExperienceItem {
  title: string;
  description: string;
}

export const PERSONAL_INFO = {
  name: "Vijay Makwana",
  title: "Senior Mobile Engineer",
  headline: "Android • Flutter • iOS • Kotlin • Dart • TypeScript",
  location: "India",
  phone: "+91 76008 47698",
  email: "makwanavijay153@gmail.com",
  portfolioUrl: "https://vijaymakwana.vercel.app",
  experienceYears: "10+",
  avatarUrl: "/assets/vijay_profile.jpg",
  shortBio:
    "Senior Mobile Engineer with 10+ years of experience building, shipping and maintaining production mobile applications across Android, Flutter and iOS. Strong background in Kotlin, Dart, Flutter and TypeScript, with hands-on experience in scalable mobile architecture, REST/API integration, automated testing, CI/CD, offline-first systems, payments, native platform integrations (MethodChannel & iOS) and production support.",
  longBio:
    "Over the past decade, I've designed and delivered mission-critical applications ranging from consumer platforms with 10M+ downloads (Tira, GoFynd) to offline-first distributed systems running on EPOS smart devices across zero-connectivity highways (Abhibus - Ixigo DriverApp). I combine deep mobile platform fundamentals across Android, Flutter, and iOS with modern AI-agentic developer environments (Claude Code & Codex across CLI & desktop, Jira/GitLab MCPs, branch-isolated task planning, autonomous CI/CD pipelines, and Android CLI simulator testing) for high-velocity, production-grade delivery.",
  socialLinks: {
    github: "https://github.com/vijaymakwana",
    linkedin: "https://linkedin.com/in/vijay-makwana1511",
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
  { value: "99.8%", label: "Crash-Free Rate" },
  { value: "Android • Flutter • iOS", label: "Multi-Platform" },
];

export const MOBILE_PLATFORM_EXPERIENCE: PlatformExperienceItem[] = [
  {
    title: "Android",
    description:
      "10+ years of production Android application development across consumer, enterprise and device-integrated applications.",
  },
  {
    title: "Flutter",
    description:
      "Production cross-platform application development using Flutter and Dart, including state management, performance optimization and platform integration.",
  },
  {
    title: "iOS",
    description:
      "Developed and published Flutter applications for iOS, including integration of native iOS functionality where Flutter platform capabilities required native implementation.",
  },
  {
    title: "MethodChannel",
    description:
      "Implemented Dart-to-native bridges for platform-specific features and integrated native iOS code with Flutter applications.",
  },
  {
    title: "Application Release",
    description:
      "Experience across mobile release workflows for Google Play and Apple App Store.",
  },
  {
    title: "CI/CD",
    description:
      "Automated mobile validation, linting, testing, build and distribution flows through GitLab CI/CD and Firebase App Distribution.",
  },
  {
    title: "Production Engineering",
    description:
      "Debugging, performance optimization, crash/reliability improvements, device integration and production issue resolution.",
  },
];

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: "abhibus-driverapp",
    title: "Abhibus - Ixigo DriverApp",
    tagline: "Enterprise Offline-First Mobility Platform on EPOS Smart Hardware",
    description:
      "A private enterprise mobility platform built for Abhibus - Ixigo (ixigo Group) bus operators and drivers, deployed on EPOS handheld smart terminals. Operates through zero-connectivity highway corridors with built-in thermal printer ticket issuance, NFC/EMV Tap-to-Pay card payments, dynamic UPI integration, and cryptographic transaction durability.",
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
      "iOS Native Integration",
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
    company: "Abhibus - Ixigo",
    role: "Senior Software Engineer II (Mobile)",
    period: "Jan 2026 – Present",
    location: "Hyderabad, India",
    companyUrl: "https://www.abhibus.com/",
    current: true,
    highlights: [
      "Architected and developed a modular Android application for bus operators and drivers using **Kotlin, Jetpack Compose, MVI and Hilt**, with automated unit testing.",
      "Developed mobile workflows for **EPOS handheld smart terminals**, integrating **thermal printer SDKs, NFC/EMV Tap-to-Pay, Dynamic UPI** and cash collection.",
      "Designed and implemented an **offline-first trip execution engine** using **Room and WorkManager** for zero-connectivity highway environments, with ordered replay and durable synchronization.",
      "Implemented secure offline data durability using **AES-GCM/RSA cryptographic mechanisms**.",
      "Built automated **GitLab CI/CD flows** covering test execution, coverage reporting, linting, release builds and **Firebase App Distribution**.",
      "Implemented **Android CLI simulator testing** to automate and standardize mobile validation workflows.",
      "Designed and applied **AI-agentic engineering workflows using Claude Code and Codex**, including feature decomposition into modular subtasks, implementation planning, specification review and branch-isolated execution.",
      "Integrated **Jira MCP and GitLab MCP** workflows into development processes to automate task context retrieval, implementation workflows and engineering operations.",
      "Established **automated engineering flows** that connect planning, implementation, validation and release activities, reducing repetitive manual development operations.",
    ],
    technologies: [
      "Kotlin",
      "Jetpack Compose",
      "MVI",
      "Hilt",
      "Room",
      "WorkManager",
      "AES-GCM / RSA",
      "EPOS SDK",
      "Thermal Printer SDK",
      "Tap-to-Pay (NFC/EMV)",
      "Dynamic UPI",
      "Claude Code",
      "Codex",
      "Jira MCP",
      "GitLab MCP",
      "GitLab CI/CD",
      "Firebase App Distribution",
      "Android CLI Simulator",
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
      "Architected and developed **[Tira](https://www.tirabeauty.com/)** from scratch, delivering a production consumer application with **10M+ downloads** and a **99.8% crash-free rate**.",
      "Developed Tira using **Kotlin, MVVM and Dagger 2**, integrating the **Juspay SDK** for payment functionality and **ModiFace AR Virtual Try-On**.",
      "Built and shipped **[PixelBin](https://play.google.com/store/apps/details?id=io.pixelbin.app)**, a cross-platform Flutter application using **BLoC and Dart Isolates**, reducing CPU image-processing latency by approximately **40%** while maintaining **<16 ms** frame times.",
      "Developed and published **Flutter applications for Android and iOS**, owning cross-platform implementation, platform integration, debugging and release activities.",
      "Implemented **Flutter MethodChannel integrations** to bridge Dart code with platform-specific native functionality, including writing and integrating **native iOS code** where required.",
      "Worked across the complete **Flutter application lifecycle**, including feature implementation, native platform integration, testing, release preparation and production support.",
      "Modernized **[Fynd Store OS](https://play.google.com/store/apps/details?id=com.fynd.pos&hl=en-IN)** using **Jetpack Compose and multi-module architecture**, improving rendering performance by approximately **25%** across tablet and mobile.",
      "Integrated the **Fynd Development Kit (FDK)** into **[GoFynd](https://play.google.com/store/apps/details?id=co.go.fynd&hl=en-IN)**, enabling live catalog synchronization, cart persistence and checkout functionality.",
      "Worked on production mobile systems involving API integrations, payments, platform capabilities, performance optimization and reliability at consumer scale.",
    ],
    technologies: [
      "Kotlin",
      "Dart",
      "Flutter",
      "iOS Native Integration",
      "MethodChannel",
      "Jetpack Compose",
      "BLoC",
      "Dart Isolates",
      "MVVM",
      "Clean Architecture",
      "Dagger 2 / Hilt",
      "Juspay SDK",
      "ModiFace AR",
      "FDK",
      "App Store & Play Store Release",
    ],
  },
  {
    id: "recro",
    company: "Recro / Recrosoft",
    role: "Senior Android Engineer",
    period: "Aug 2020 – Mar 2021",
    location: "Bengaluru, India",
    companyUrl: "https://recro.io/",
    highlights: [
      "Implemented Chat and Appointment modules for **[DealerSocket CRM](https://play.google.com/store/apps/details?id=com.dealersocket.crm&hl=en-IN)** using **Kotlin, MVVM and Coroutines**, supporting **10,000+ daily active users**.",
      "Built Udaan's Checklist Management application using **Kotlin, Jetpack Compose and Algolia search**.",
      "Developed production mobile features while focusing on maintainability, stability and application-level performance.",
      "Authored unit and instrumentation test suites using **JUnit, Koin and Mockito**, improving regression coverage and release confidence.",
      "Investigated and resolved application issues across functionality and device environments as part of production development and maintenance.",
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
      "Algolia Search",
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
      "Developed and maintained multiple production Android applications, including Helpr, GTPL Buzz, Peoplenect and ProTeen.",
      "Implemented offline data caching using **Room** and network integration using **Retrofit**.",
      "Developed location-based functionality using **Google Maps**, including map clustering and mobile location workflows.",
      "Integrated **ExoPlayer** for video streaming and media playback functionality.",
      "Worked across multiple production codebases and client requirements, contributing to feature development, debugging, maintenance and release delivery.",
    ],
    technologies: [
      "Android SDK",
      "Java",
      "Kotlin",
      "Room",
      "Retrofit",
      "Google Maps Clustering",
      "ExoPlayer",
      "MVVM",
      "REST APIs",
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Mobile Platforms",
    skills: [
      "Android",
      "Flutter",
      "iOS",
      "Cross-Platform Mobile Development",
      "Android SDK",
      "Flutter SDK",
    ],
  },
  {
    category: "Languages",
    skills: ["Kotlin", "Dart", "Java", "TypeScript", "JavaScript"],
  },
  {
    category: "Android & UI",
    skills: [
      "Jetpack Compose",
      "Coroutines",
      "Flow",
      "StateFlow",
      "Room",
      "WorkManager",
      "CameraX",
      "ML Kit",
    ],
  },
  {
    category: "Flutter & Native Integration",
    skills: [
      "BLoC",
      "Dart Isolates",
      "MethodChannel",
      "Native Platform Integration",
      "Android/iOS Build & Release",
    ],
  },
  {
    category: "Architecture",
    skills: [
      "MVVM",
      "MVI",
      "Clean Architecture",
      "Modular Architecture",
      "Offline-First Systems",
      "SOLID",
      "Hilt / Dagger 2",
    ],
  },
  {
    category: "API & Data",
    skills: [
      "REST APIs",
      "JSON",
      "Retrofit",
      "Local Data Persistence",
      "Offline Caching",
    ],
  },
  {
    category: "AI-Agentic Engineering",
    skills: [
      "Claude Code",
      "Codex",
      "Jira MCP",
      "GitLab MCP",
      "Task Decomposition",
      "Branch Isolation",
      "Automated Development Workflows",
      "Automated CI/CD Flows",
    ],
  },
  {
    category: "CI/CD & Release",
    skills: [
      "Git",
      "GitLab CI/CD",
      "Automated Release Builds",
      "Firebase App Distribution",
      "Google Play Release",
      "Apple App Store Release",
    ],
  },
  {
    category: "Payments & Device Integration",
    skills: [
      "Juspay SDK",
      "NFC/EMV",
      "Tap-to-Pay",
      "UPI",
      "Dynamic QR",
      "EPOS Devices",
      "Thermal Printer SDK",
    ],
  },
  {
    category: "Testing & Quality",
    skills: [
      "Unit Testing",
      "Instrumentation Testing",
      "JUnit",
      "Mockito",
      "Turbine",
      "Robolectric",
      "MockWebServer",
      "Android CLI Simulator",
    ],
  },
];
