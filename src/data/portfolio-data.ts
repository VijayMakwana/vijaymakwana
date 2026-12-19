export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  companyUrl: string;
  current?: boolean;
  previewImage?: string;
  highlights: string[];
  technologies: string[];
}

export interface ProjectArchitectureCard {
  badge: string;
  title: string;
  subtitle: string;
  specs: { k: string; v: string }[];
}

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  platform: "Android" | "Flutter" | "EPOS / Enterprise" | "AI & Tooling";
  downloads?: string;
  isPrivateEnterprise?: boolean;
  deploymentTarget?: string;
  playStoreUrl?: string;
  secondaryStoreUrl?: { label: string; url: string };
  webUrl?: string;
  previewImage?: string;
  galleryImages?: string[];
  architectureCard?: ProjectArchitectureCard;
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

export interface PortfolioCardItem {
  id: "skills" | "career" | "platforms" | "projects" | "about";
  number: string;
  title: string;
  href: string;
  slug: string;
  color: string;
  description: string;
}

export interface FoundationMilestone {
  year: string;
  label: string;
  title: string;
  subtitle: string;
  active?: boolean;
}

export const PORTFOLIO_CARDS: PortfolioCardItem[] = [
  {
    id: "skills",
    number: "01",
    title: "Skills",
    href: "/skills",
    slug: "vijaymakwana-01",
    color: "#3b6dc4",
    description: "Education & 10 technical capability matrices",
  },
  {
    id: "career",
    number: "02",
    title: "Career",
    href: "/career",
    slug: "vijaymakwana-02",
    color: "#ad4650",
    description: "10+ years across Abhibus - Ixigo, Fynd, Recro & Inexture",
  },
  {
    id: "platforms",
    number: "03",
    title: "Platforms",
    href: "/platforms",
    slug: "vijaymakwana-03",
    color: "#8e4cc1",
    description: "Android, Flutter, iOS, MethodChannel & CI/CD release craft",
  },
  {
    id: "projects",
    number: "04",
    title: "Projects",
    href: "/projects",
    slug: "vijaymakwana-04",
    color: "#1f822b",
    description: "10M+ scale consumer apps & EPOS enterprise hardware",
  },
  {
    id: "about",
    number: "05",
    title: "About",
    href: "/about",
    slug: "vijaymakwana-05",
    color: "#8f6d08",
    description: "Engineering philosophy, career metrics & direct contact",
  },
];

export const PERSONAL_INFO = {
  name: "Vijay Makwana",
  title: "Senior Mobile Engineer",
  headline: "Android • Flutter • iOS • Kotlin • Swift • Dart • TypeScript",
  heroHeadline: "Engineering mobile systems that scale from pocket to EPOS.",
  location: "India",
  phone: "+91 76008 47698",
  email: "makwanavijay153@gmail.com",
  portfolioUrl: "https://vijaymakwana.vercel.app",
  experienceYears: "10+",
  avatarUrl: "/assets/vijay_profile.jpg",
  shortBio:
    "Senior Mobile Engineer with 10+ years of experience building, shipping and maintaining production mobile applications across Android, Flutter and iOS. Strong background in Kotlin, Swift, Dart, Flutter and TypeScript, spanning multi-module SDKs, Jetpack Compose, offline-first EPOS systems, automated UI/unit testing, CI/CD, full-stack Next.js consoles and AI-agentic developer tooling.",
  longBio:
    "Over the past decade, I've designed and delivered mission-critical software ranging from 10M+ download consumer platforms (Tira, GoFynd) and the AbhiBus multi-module Android SDK inside ixigo Trains to an offline-first EPOS DriverApp, white-label Kotlin/Swift store apps, a Next.js + Supabase operations console, and MobileGenAI — a TypeScript MCP engineering platform powering spec-driven UI testing and confidence-gated delivery.",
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

export const FOUNDATION_MILESTONES: FoundationMilestone[] = [
  {
    year: "2012 – 2016",
    label: "Bachelor of Engineering",
    title: "B.E. in Information Technology",
    subtitle: "Vishwakarma Government Engineering College, Ahmedabad",
  },
  {
    year: "2016 – 2020",
    label: "Inexture Solutions",
    title: "Senior Android Engineer",
    subtitle: "Production consumer apps, Google Maps, Room & ExoPlayer",
  },
  {
    year: "2020 – 2021",
    label: "Recro / Recrosoft",
    title: "Senior Android Engineer",
    subtitle: "DealerSocket CRM (10K+ DAU) & Jetpack Compose delivery",
  },
  {
    year: "2021 – 2025",
    label: "Fynd (Jio-Fynd)",
    title: "SDE II — Android & Flutter",
    subtitle: "Tira (10M+ installs), PixelBin (Flutter Android/iOS), Store OS",
  },
  {
    year: "2026 – Present",
    label: "Abhibus - Ixigo",
    title: "Senior Software Engineer II (Mobile)",
    subtitle:
      "AbhiBus Android SDK (ixigo Trains), EPOS DriverApp, Native iOS Shells & AI Tooling",
    active: true,
  },
];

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
      "10+ years of production Android engineering across 10M+ consumer apps, multi-module SDKs (Koin, Compose, Navigation 3), partner host integrations, and offline-first EPOS systems.",
  },
  {
    title: "Flutter",
    description:
      "Production cross-platform application development using Flutter and Dart, including BLoC state management, Dart Isolates optimization and platform integration.",
  },
  {
    title: "iOS",
    description:
      "Built and published native iOS apps in Swift (WKWebView, WKDownload, hardened UrlPolicy, per-operator xcconfig branding schemes) alongside native iOS integrations for Flutter.",
  },
  {
    title: "MethodChannel",
    description:
      "Implemented Dart-to-native bridges and injected JS/WebKit platform bridges (APP_PLATFORM, native ticket downloads) across Android and iOS.",
  },
  {
    title: "Application Release",
    description:
      "End-to-end Play Store and App Store delivery across white-label multi-operator app flavors, signing, BOM publishing and staged production rollouts.",
  },
  {
    title: "CI/CD",
    description:
      "Automated validation, Kover coverage gates, Maestro impact-mapped UI test suites, Robolectric/Roborazzi checks, and GitLab CI/CD pipelines to Firebase App Distribution.",
  },
  {
    title: "Production Engineering",
    description:
      "Cross-host RCA (SDK network replay & BOM diagnostics), layered observability (Sentry, Bugfender, HyperLog, Crashlytics), Slack alerting and production reliability.",
  },
];

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: "abhibus-driverapp",
    title: "GDS DriverApp & White-Label EPOS Platform",
    tagline:
      "Built-from-Scratch Offline EPOS Driver Suite, Next.js Console & Native iOS/Android Shells",
    description:
      "End-to-end multi-operator bus platform built from scratch across three production surfaces: a modular Kotlin/Compose DriverApp for EPOS terminals, a Next.js + Supabase/Firebase operations workspace, and multi-flavor Kotlin Android & native Swift iOS passenger apps.",
    platform: "EPOS / Enterprise",
    isPrivateEnterprise: true,
    deploymentTarget: "EPOS Enterprise Store + Play Store & App Store (White-Label)",
    webUrl: "https://www.abhibus.com/",
    architectureCard: {
      badge: "Offline-First EPOS + Full-Stack Suite",
      title: "DriverApp, Ops Console & Store Shells",
      subtitle:
        "Modular app -> feature -> core Android hardware runtime paired with Next.js RBAC ops telemetry and native Swift/Kotlin shells.",
      specs: [
        { k: "DriverApp", v: "Compose • Navigation 3 • MVI" },
        { k: "Durability", v: "Room Recovery Ledger • AES-GCM" },
        { k: "Peripherals", v: "PaySwiff/Nexgo Print • UPI Guard" },
        { k: "Companion", v: "Next.js / Supabase • Swift iOS" },
      ],
    },
    technologies: [
      "Kotlin",
      "Jetpack Compose",
      "Navigation 3",
      "Swift (WKWebView)",
      "MVI Architecture",
      "Hilt",
      "Room",
      "WorkManager",
      "MQTT",
      "EPOS Thermal Print SDK",
      "Next.js",
      "Supabase RBAC/RLS",
      "Firebase Cloud Functions",
    ],
    highlights: [
      "Built the modular clean-architecture GDS DriverApp (app -> feature:* -> core:* with Kover coverage gates) featuring MVI, atomic Room commits, MQTT live-trip foreground service, and offline booking recovery ledger.",
      "Integrated headless PaySwiff/Nexgo EPOS thermal printing, berth/mixed seat booking, UPI status-recheck payment protection, and HyperLog/Sentry/Bugfender behind Remote Config kill-switches.",
      "Built a Next.js / React / Supabase RBAC operations console with explicit staging/prod login safety, Firestore/Storage/Remote Config inspectors, and Firebase Functions Slack failure alerts.",
      "Modernized the Android passenger shell (Java to Kotlin) and shipped native Swift iOS (WKWebView, WKDownload, per-operator xcconfig schemes, UrlPolicy tests) to Play Store and App Store.",
    ],
    galleryImages: [],
  },
  {
    id: "abhibus-android-sdk",
    title: "AbhiBus Android App & ixigo Host SDK",
    tagline:
      "10M+ Download Consumer Bus App & Multi-Module SDK Inside ixigo Trains",
    description:
      "Core mobile engineering across the flagship AbhiBus consumer Android app (10M+ Google Play downloads) and its modular SDK powering dynamic-feature bus search, 360° bus interiors, RTC booking, and post-booking flows inside ixigo Trains.",
    platform: "Android",
    downloads: "10M+ Downloads",
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.app.abhibus&hl=en_IN&gl=IN",
    secondaryStoreUrl: {
      label: "ixigo Trains (SDK Host)",
      url: "https://play.google.com/store/apps/details?id=com.ixigo.train.ixitrain&hl=en_IN&gl=IN",
    },
    webUrl: "https://www.abhibus.com/",
    previewImage: "/assets/abhibus2.jpg",
    architectureCard: {
      badge: "Multi-Module SDK & Host Integration",
      title: "AbhiBus BOM + ixigo Trains Host",
      subtitle:
        "Published multi-module Kotlin/Compose SDK embedded inside partner dynamic-feature hosts with honest Maestro UI gates.",
      specs: [
        { k: "UI & State", v: "Jetpack Compose • Koin • StateFlow" },
        { k: "Host SDK", v: "ixigo BOM • Dynamic Feature Module" },
        { k: "Android 16", v: "ProgressStyle Live Update Service" },
        { k: "QA Suite", v: "Maestro UI Flows • Robolectric" },
      ],
    },
    technologies: [
      "Kotlin",
      "Jetpack Compose",
      "Koin",
      "StateFlow / MVI",
      "Dynamic Feature SDK",
      "Android 16 ProgressStyle",
      "CleverTap & Adjust",
      "Maestro UI Tests",
      "Robolectric & Roborazzi",
      "MockK & JUnit4",
      "GitLab CI/CD",
    ],
    highlights: [
      "Delivered flagship features across the 10M+ download AbhiBus Android app and host SDK: 360° bus inspection flows, Govt RTC booking (APSRTC, TGSRTC, KSRTC, UPSRTC), Safety-Verified & Pink Seats filtering, Modify Booking, Reschedule workflows, Seat-level Offers & GIBS carousel, and Android 16 promoted Live Tracking notifications.",
      "Diagnosed and resolved cross-host SSO cookie persistence, payment BOM compatibility, wallet crash scenarios, and Adjust-to-CleverTap attribution inside the ixigo Trains host app via local BOM builds.",
      "Scaled the impact-mapped Maestro UI test suite with honest PASS/SKIP/FAIL contracts and release-minified execution backed by JUnit, Robolectric, and MockK unit tests.",
    ],
    galleryImages: [
      "/assets/abhibus2.jpg",
      "/assets/abhibus4.jpg",
      "/assets/abhibus1.jpg",
      "/assets/abhibus3.jpg",
      "/assets/abhibus5.jpg",
      "/assets/abhibus6.jpg",
    ],
  },
  {
    id: "mobilegenai-platform",
    title: "MobileGenAI: Agentic Mobile Dev Platform",
    tagline:
      "TypeScript MCP Server, Quality Gates & Multi-Agent Plugin for Mobile Teams",
    description:
      "Solely authored engineering automation platform written in TypeScript with Vitest suites and LLM pressure evals, turning AI coding into a spec-driven, consent-gated workflow for Android and Flutter teams across Claude Code, Codex, Cursor, Copilot, and Gemini CLI; also a core contributor to the Atlas ticket-to-MR Electron/React app.",
    platform: "AI & Tooling",
    architectureCard: {
      badge: "AI-Agentic Engineering Platform",
      title: "MCP Server + Confidence Gates",
      subtitle:
        "Deterministic tool-enforced workflow connecting Jira/GitLab specs, Maestro device runs, screenshot diffs, and review panels.",
      specs: [
        { k: "Platform", v: "MCP Tools • Workflow Skills • Agents" },
        { k: "Quality Gates", v: "Base-vs-Head • Kover • Pixelmatch" },
        { k: "Guardrails", v: "Lifecycle Hooks • Human Approvals" },
        { k: "Verification", v: "Vitest Suites • LLM Pressure Evals" },
      ],
    },
    technologies: [
      "TypeScript",
      "Node.js",
      "@modelcontextprotocol/sdk",
      "Claude Code & Codex",
      "Electron & React",
      "Vitest",
      "SQLite",
      "Pixelmatch",
      "Maestro & ADB",
      "Jira & GitLab MCPs",
    ],
    highlights: [
      "Built an extensive suite of deterministic MCP tools, workflow skills, specialized agents, and lifecycle hook guards orchestrating Gradle, Flutter, adb, Maestro impact testing, pixel-diff screenshots, accessibility, and Play-policy checks.",
      "Engineered honest base-vs-head reporting where unavailable checks never pass as green, backed by explicit human-words consent verification and cited knowledge bases.",
      "Core contributor to the Atlas ticket-to-MR Electron/React desktop app and plugin, plus Java / Spring Boot & React dynamic-pricing services.",
    ],
    galleryImages: [],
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
      "Led the Android engineering team to architect and build the app from the ground up to national launch.",
      "Integrated ModiFace Virtual Try-On (VTO) SDK for live camera-based AR makeup simulation.",
      "Built resilient Juspay payment checkout pipeline with seamless intent fallback and 99.8% crash-free rate.",
    ],
    previewImage: "/assets/tira1.jpg",
    galleryImages: [
      "/assets/tira1.jpg",
      "/assets/tira2.jpg",
      "/assets/tira3.jpg",
      "/assets/tira4.jpg",
      "/assets/tira5.jpg",
      "/assets/tira6.jpg",
      "/assets/tira7.jpg",
    ],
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
    galleryImages: [
      "/assets/pixelbin1.jpg",
      "/assets/pixelbin2.jpg",
      "/assets/pixelbin3.jpg",
      "/assets/pixelbin4.jpg",
      "/assets/pixelbin5.jpg",
      "/assets/pixelbin6.jpg",
    ],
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
    previewImage: "/assets/storeos1.jpg",
    galleryImages: [
      "/assets/storeos1.jpg",
      "/assets/storeos2.jpg",
      "/assets/storeos3.jpg",
      "/assets/storeos4.jpg",
      "/assets/storeos5.jpg",
      "/assets/storeos6.jpg",
      "/assets/storeos7.jpg",
    ],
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
    galleryImages: [
      "/assets/fynd1.jpg",
      "/assets/fynd2.jpg",
      "/assets/fynd3.jpg",
      "/assets/fynd4.jpg",
      "/assets/fynd5.jpg",
      "/assets/fynd6.jpg",
      "/assets/fynd7.jpg",
      "/assets/fynd8.jpg",
    ],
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
    galleryImages: [
      "/assets/ds1.jpg",
      "/assets/ds2.jpg",
      "/assets/ds3.jpg",
      "/assets/ds4.jpg",
      "/assets/ds5.jpg",
      "/assets/ds6.jpg",
      "/assets/ds7.jpg",
    ],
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
    previewImage: "/assets/abhibus2.jpg",
    highlights: [
      "**AbhiBus Multi-Module Android App & ixigo Host SDK:** Delivered modular Kotlin/Compose features (Modify Booking, Reschedule, Seat-level Offers, Women Zone, Android 16 **ProgressStyle Live Update** notifications) and resolved cross-host SSO cookie, payment BOM, and wallet bugs verified inside **ixigo Trains** via local SDK builds.",
      "**GDS DriverApp (Built from scratch):** Architected modular clean-architecture (app -> feature:* -> core:* with Kover coverage gates) using **Jetpack Compose, Navigation 3, MVI, Hilt, Room offline sync recovery ledger, MQTT live telemetry**, **PaySwiff/Nexgo EPOS thermal printing**, UPI status-recheck protection, and **AES-GCM/RSA durability**.",
      "**White-Label Android & Native Swift iOS Store Apps:** Migrated the Android operator shell from Java to Kotlin and built native **iOS Swift (WKWebView, WKDownload, per-operator xcconfig schemes, unit-tested UrlPolicy)** with native ticket download and checkout bridges, shipping production Play Store and App Store releases.",
      "**Full-Stack Ops Console & Cloud Services:** Built the companion **Next.js / React / Supabase RBAC / Firebase** operations dashboard with Firestore/Storage/Remote Config inspectors and **Firebase Cloud Functions** Slack alerting, plus **Java / Spring Boot** & React demand-calendar modules during HackWeek.",
      "**MobileGenAI & Atlas AI-Agentic Tooling:** Solely authored **MobileGenAI**, a TypeScript MCP server and multi-agent engineering plugin with automated Vitest suites & LLM evals, and served as a core contributor to the **Atlas** ticket-to-MR Electron/React workspace.",
      "**Automated Quality & CI/CD Gates:** Scaled the impact-mapped **Maestro UI test suite** with honest PASS/SKIP/FAIL contracts alongside JUnit, **MockK, Robolectric, Roborazzi**, Kover coverage, and automated GitLab CI/CD pipelines to Firebase App Distribution & app stores.",
    ],
    technologies: [
      "Kotlin",
      "Jetpack Compose",
      "Navigation 3",
      "Swift (iOS)",
      "TypeScript",
      "MVI / Koin / Hilt",
      "Room & WorkManager",
      "MQTT & Firestore",
      "EPOS & Thermal Print SDK",
      "Tap-to-Pay & Dynamic UPI",
      "AES-GCM / RSA",
      "Maestro & Robolectric",
      "Next.js / React / Supabase",
      "Spring Boot",
      "MCP Server / Claude Code",
      "GitLab CI/CD",
    ],
  },
  {
    id: "fynd",
    company: "Fynd (Jio-Fynd)",
    role: "SDE II",
    period: "Apr 2021 – May 2025",
    location: "Mumbai, India",
    companyUrl: "https://www.fynd.com/",
    previewImage: "/assets/tira1.jpg",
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
    previewImage: "/assets/ds1.jpg",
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
    previewImage: "/assets/helpr1.jpg",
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
    skills: ["Kotlin", "Swift", "Dart", "Java", "TypeScript", "JavaScript"],
  },
  {
    category: "Android & UI",
    skills: [
      "Jetpack Compose",
      "Navigation 3",
      "Coroutines",
      "Flow",
      "StateFlow",
      "Room",
      "WorkManager",
      "Android 16 ProgressStyle",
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
      "Swift WKWebView & WKDownload",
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
      "Multi-Module SDK & BOM",
      "Offline-First Systems",
      "SOLID",
      "Hilt / Koin / Dagger 2",
    ],
  },
  {
    category: "API & Data",
    skills: [
      "REST APIs",
      "JSON / Moshi",
      "Retrofit / OkHttp",
      "MQTT Real-Time",
      "Supabase RBAC / PostgreSQL",
      "Firestore & Offline Sync",
    ],
  },
  {
    category: "AI-Agentic Engineering",
    skills: [
      "MCP Servers (@modelcontextprotocol/sdk)",
      "Claude Code Plugins & Hooks",
      "Codex",
      "Jira & GitLab MCPs",
      "Electron & React Tooling",
      "Next.js / Spring Boot",
      "Spec & Confidence Gates",
      "Automated CI/CD Flows",
    ],
  },
  {
    category: "CI/CD & Release",
    skills: [
      "Git",
      "GitLab CI/CD",
      "Kover Coverage Gates",
      "White-Label Flavors / xcconfig",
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
      "UPI & Dynamic QR",
      "EPOS Devices",
      "PaySwiff / Nexgo Thermal Print",
    ],
  },
  {
    category: "Testing & Quality",
    skills: [
      "Maestro Impact UI Flows",
      "Unit & Instrumentation Testing",
      "JUnit4 / MockK / Truth",
      "Mockito & Turbine",
      "Robolectric & Roborazzi",
      "Vitest & LLM Evals",
      "MockWebServer",
      "Android CLI Simulator",
    ],
  },
];
