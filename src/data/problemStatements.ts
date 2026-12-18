import { DomainCategory, ProblemStatement } from "@/types/problem";

export const DOMAIN_CATEGORIES: DomainCategory[] = [
  "AI / ML",
  "DATA SCIENCE",
  "CYBERSECURITY",
  "WEB & APP DEV",
];

export const OFFICIAL_PROBLEM_STATEMENTS: ProblemStatement[] = [
  {
    id: "PC-AI-01",
    domain: "AI / ML",
    title: "Vernacular Voice Assistant for Essential Public Services",
    leadQuote:
      '"Essential digital services fail millions when interfaces speak only one language and demand multi-step form literacy."',
    summary:
      "Millions of non-English-speaking citizens and elderly users struggle to navigate government portals, banking apps, or hospital booking websites due to language barriers and complex multi-step digital forms.",
    challengeBrief:
      "Public welfare portals, banking apps, railway reservations, and hospital registration systems increasingly default to English-heavy, multi-screen web forms. For non-English-speaking citizens and senior citizens, unfamiliar jargon, CAPTCHAs, and document upload steps cause high drop-off rates or forced dependency on middlemen. Existing screen readers merely read raw English labels aloud rather than helping users understand what each field asks.",
    realWorldContext:
      "Across urban and semi-urban areas, citizens frequently pay informal agents or visit cyber cafes just to book a hospital slot, check pension status, or submit a utility grievance.",
    beneficiaries:
      "Non-English-speaking citizens, senior citizens, first-time digital service users.",
    status: "Active",
    isOfficial: true,
  },
  {
    id: "PC-AI-02",
    domain: "AI / ML",
    title: "Real-Time Misinformation & Deepfake Context Checker for Messaging Apps",
    leadQuote:
      '"A doctored screenshot travels across fifty family groups before anyone pauses to ask if it is real."',
    summary:
      "Doctored screenshots, manipulated videos, and misleading health or financial claims spread rapidly across family and community chat groups without an accessible way to verify authenticity.",
    challengeBrief:
      "End-to-end encrypted messaging apps have become a primary source of news for millions of households, allowing manipulated images, AI-cloned audio, out-of-context videos, and fake advisories to spread unchecked. Existing fact-checking platforms don't help in the moment—users have to leave the chat, search manually, and read dense articles, so almost nobody verifies before forwarding.",
    realWorldContext:
      "During health scares, financial scams, or local rumours, fake bank notices and edited news clips cause real panic and money loss.",
    beneficiaries:
      "Everyday smartphone users, senior citizens, online community groups.",
    status: "Active",
    isOfficial: true,
  },
  {
    id: "PC-AI-03",
    domain: "AI / ML",
    title: "Adaptive Skill-Gap & Personalized Study Path Generator",
    leadQuote:
      '"Generic playlists treat every learner like a blank slate while placement deadlines tick down."',
    summary:
      "Students preparing for technical roles and placements waste hours on generic tutorials instead of following targeted learning paths aligned with their weak areas and evolving job roles.",
    challengeBrief:
      "College students preparing for campus placements, internships, and technical roles often follow one-size-fits-all roadmaps or random video playlists without knowing which core concepts they actually lack for their target roles. Static syllabi and generic prep sheets fail to adapt as job requirements evolve or as a student masters some topics while struggling with others.",
    realWorldContext:
      "Students burn out spending weeks revising familiar basics while critical role-specific gaps go unnoticed until interview rejections happen.",
    beneficiaries:
      "College students, placement cell coordinators, self-paced technical learners.",
    status: "Active",
    isOfficial: true,
  },
  {
    id: "PC-DS-01",
    domain: "DATA SCIENCE",
    title: "Street-Level Air Quality & Urban Heat Island Decision Dashboard",
    leadQuote:
      '"A single city-wide AQI number hides the choking dust outside a school gate and the heat trap at a transit junction."',
    summary:
      "City residents, schools, and urban planners rely on coarse city-wide AQI averages that hide severe localized pollution spikes and heat pockets near construction zones, traffic junctions, and industrial corridors.",
    challengeBrief:
      "Metropolitan cities often rely on a handful of sparse regulatory air-quality stations, reporting a single neighborhood average that masks dangerous dust plumes and heat islands along arterial roads, construction sites, and dense concrete wards. Coarse city-wide bulletins leave schools, outdoor workers, and planners blind to street-level spikes that vary block by block.",
    realWorldContext:
      "Morning school assemblies and evening commutes frequently coincide with unflagged local pollution and extreme heat stress in low-canopy neighborhoods.",
    beneficiaries:
      "Urban residents, schools, public health officials, city planners.",
    status: "Active",
    isOfficial: true,
  },
  {
    id: "PC-DS-02",
    domain: "DATA SCIENCE",
    title: "Public Hospital OPD Queue & Bed Turnover Predictor",
    leadQuote:
      '"Patients wait from dawn outside overcrowded OPD counters while wards scramble with unpredictable discharge bottlenecks."',
    summary:
      "Patients visiting government and charitable hospitals face multi-hour waiting times and uncertain ward availability because scheduling ignores seasonal illness surges and consultation duration patterns.",
    challengeBrief:
      "Public and charitable hospitals handle massive outpatient volumes daily, relying on static doctor rosters and manual paper tokens that break down during seasonal illness surges and post-holiday backlogs. Meanwhile, inpatient wards suffer artificial bed delays because discharge clearances and bed readiness are tracked manually without real-time coordination.",
    realWorldContext:
      "Families travel hours from surrounding towns only to stand in chaotic queues with no wait-time visibility, while nurses spend crucial time manually calling wards for vacant beds.",
    beneficiaries:
      "Hospital administrators, doctors, nursing staff, OPD patients.",
    status: "Active",
    isOfficial: true,
  },
  {
    id: "PC-CS-01",
    domain: "CYBERSECURITY",
    title: "Malicious Browser Extension & OAuth App Permission Watchdog",
    leadQuote:
      '"One careless click on Sign in with Google or a free PDF extension can leave silent backdoors open for years."',
    summary:
      "Everyday users frequently click 'Sign in with Google' or install free browser extensions for PDFs and coupons without realizing those tools retain persistent access to emails, cloud drives, and active sessions.",
    challengeBrief:
      "Users routinely grant sweeping permissions—such as reading emails, modifying cloud drive files, or inspecting every webpage—to seemingly harmless browser extensions and third-party OAuth apps. Permission screens use cryptic technical jargon, and once granted, dormant tokens and silently updated extensions retain persistent background access long after users stop using the tool.",
    realWorldContext:
      "Legitimate extensions are frequently sold to malicious actors and pushed silent data-stealing updates, while forgotten third-party app tokens expose student and work accounts during breaches.",
    beneficiaries:
      "Students, professionals, everyday web users.",
    status: "Active",
    isOfficial: true,
  },
  {
    id: "PC-CS-02",
    domain: "CYBERSECURITY",
    title: "Real-Time Smishing & Fake Bank/Courier SMS Interceptor",
    leadQuote:
      '"A single urgent KYC suspension SMS or fake delivery link can drain a lifetime of savings in sixty seconds."',
    summary:
      "Fraudulent text messages impersonating banks, KYC updates, electricity boards, and delivery services trick smartphone users into clicking credential-harvesting links.",
    challengeBrief:
      "SMS phishing attacks impersonating banks, courier services, electricity boards, and tax notices exploit urgent language, spoofed sender headers, and shortened URLs that lead to credential-harvesting clones. Traditional spam filters rely on static blocklists that miss newly registered phishing domains launched minutes before a scam wave hits.",
    realWorldContext:
      "Scammers increasingly pair fake courier or KYC texts with malicious links, causing rapid financial loss especially among mobile banking users and senior citizens.",
    beneficiaries:
      "Mobile banking users, senior citizens, everyday smartphone users.",
    status: "Active",
    isOfficial: true,
  },
  {
    id: "PC-WD-01",
    domain: "WEB & APP DEV",
    title: "Transparent Event Budget, Receipt & Split-Expense Manager for Student Committees",
    leadQuote:
      '"Messy spreadsheets and missing chai-bill photos turn every college fest audit into a nightmare."',
    summary:
      "College fest teams and student clubs struggle with messy spreadsheets, unverified bills, delayed reimbursements, and unclear budget visibility across multiple coordinators and vendors.",
    challengeBrief:
      "Running a college fest or student club involves dozens of parallel purchases—stage setup, printing, hospitality, prizes, and vendor advances—paid across multiple coordinators using personal UPI accounts and scattered chat bill photos. Treasurers and faculty coordinators end up reconciling mismatched spreadsheets, duplicate claims, and undocumented expenses weeks after the event.",
    realWorldContext:
      "During peak fest week, coordinators spend out-of-pocket without real-time visibility into remaining category budgets, leading to budget overruns and delayed reimbursements.",
    beneficiaries:
      "College fest committees, student clubs, treasurers, faculty coordinators.",
    status: "Active",
    isOfficial: true,
  },
  {
    id: "PC-WD-02",
    domain: "WEB & APP DEV",
    title: "Offline-First Monsoon, Flood & Emergency SOS Companion App",
    leadQuote:
      '"When floodwaters rise and cell towers go dark, cloud-dependent emergency apps fail right when lives depend on them."',
    summary:
      "During severe waterlogging, extreme weather, or network blackouts, residents lose cellular connectivity and lack reliable access to nearby shelters, verified emergency contacts, and local volunteer help.",
    challengeBrief:
      "Severe urban flooding, cyclones, and power outages routinely knock out mobile data towers just as residents need evacuation routes, nearby relief shelters, medical contacts, and family status updates. Conventional map and messaging apps become unusable blank screens the moment cellular connectivity drops.",
    realWorldContext:
      "Trapped commuters and elderly residents in flood-prone neighborhoods cannot broadcast their location or find out which nearby shelters remain dry and open.",
    beneficiaries:
      "Urban commuters, flood-prone neighborhood residents, local relief volunteers.",
    status: "Active",
    isOfficial: true,
  },
  {
    id: "PC-WD-03",
    domain: "WEB & APP DEV",
    title: "Elderly Medication Adherence & Family Caregiver Alert App",
    leadQuote:
      '"Managing five daily prescriptions gets confusing fast, and working children shouldn’t have to guess whether their parents took morning doses safely."',
    summary:
      "Senior citizens living independently or managing multiple daily prescriptions often miss doses or take duplicate medication, leaving working family members without real-time reassurance.",
    challengeBrief:
      "Elderly patients managing chronic conditions frequently juggle multiple lookalike tablets across morning, afternoon, and night schedules—often before or after meals. Standard alarm apps are easily dismissed and forgotten, while mainstream health apps overwhelm seniors with tiny fonts, complex charts, and cluttered interfaces.",
    realWorldContext:
      "Missed doses or accidental double-dosing put seniors at serious health risk, while working family caregivers in other cities remain anxious without reliable daily confirmation.",
    beneficiaries:
      "Senior citizens, chronic-care patients, working family caregivers.",
    status: "Active",
    isOfficial: true,
  },
];

export const JUDGING_RUBRIC = [
  { criterion: "Creativity & Innovation", marks: 25 },
  { criterion: "Proposed Solution & Problem Understanding", marks: 25 },
  { criterion: "Technical Knowledge & Feasibility", marks: 20 },
  { criterion: "Presentation & Communication", marks: 20 },
  { criterion: "Future Scope & Impact", marks: 10 },
];

export interface SlideSpec {
  slideNumber: number;
  title: string;
  badge: "MANDATORY" | "CORE SLIDE";
  requirement: "Mandatory" | "Core";
  description: string;
}

export const PPT_CALLOUT_NOTES = {
  spareSlideTitle: "+1 OPTIONAL SPARE SLIDE",
  spareSlideText:
    "Need extra room for visuals, diagrams, or architecture? You may add 1 optional spare slide (max 9 slides total) before Thank You.",
  blindJudgingTitle: "BLIND JUDGING RULE",
  blindJudgingText:
    "Do NOT mention participant names or college name anywhere in your slides — use Team Name & PS ID only.",
};

export const PPT_SLIDE_STRUCTURE: SlideSpec[] = [
  {
    slideNumber: 1,
    title: "Title & Problem ID",
    badge: "MANDATORY",
    requirement: "Mandatory",
    description:
      "Team Name, PS ID (e.g. PC-AI-01) & Solution Title ONLY. No personal or college names.",
  },
  {
    slideNumber: 2,
    title: "Problem & Pain Point",
    badge: "CORE SLIDE",
    requirement: "Core",
    description:
      "Who faces the problem, real-world impact, and gaps in existing solutions.",
  },
  {
    slideNumber: 3,
    title: "Proposed Solution",
    badge: "CORE SLIDE",
    requirement: "Core",
    description:
      "Your core innovation, value proposition, and how it solves the problem.",
  },
  {
    slideNumber: 4,
    title: "System Architecture",
    badge: "CORE SLIDE",
    requirement: "Core",
    description:
      "End-to-end workflow diagram, tech stack, or data/ML pipeline.",
  },
  {
    slideNumber: 5,
    title: "Key Features & Impact",
    badge: "CORE SLIDE",
    requirement: "Core",
    description:
      "Standout features, user benefits, and measurable real-world impact.",
  },
  {
    slideNumber: 6,
    title: "Innovation & Uniqueness",
    badge: "CORE SLIDE",
    requirement: "Core",
    description:
      "Core USPs, originality, and how your approach stands out from existing solutions.",
  },
  {
    slideNumber: 7,
    title: "Feasibility & Roadmap",
    badge: "CORE SLIDE",
    requirement: "Core",
    description:
      "Implementation practicality, challenges, scalability, and future scope.",
  },
  {
    slideNumber: 8,
    title: "Thank You",
    badge: "MANDATORY",
    requirement: "Mandatory",
    description:
      "Closing slide with Team Name & PS ID only (ready for Judges' Q&A).",
  },
];

export const SPRINT_TIMELINE_STAGES = [
  {
    stage: "Stage 01",
    duration: "60 MIN",
    label: "Research & Deck Creation",
  },
  {
    stage: "Stage 02",
    duration: "15 MIN",
    label: "Presentation Submission",
  },
  {
    stage: "Stage 03",
    duration: "05 MIN",
    label: "Live Stage Pitch",
  },
  {
    stage: "Stage 04",
    duration: "02 MIN",
    label: "Judges' Q&A",
  },
];
