import { DomainCategory, ProblemStatement } from "@/types/problem";

export const DOMAIN_CATEGORIES: DomainCategory[] = [
  "AI / ML",
  "DATA SCIENCE",
  "CYBERSECURITY",
  "WEB & APP DEV",
  "OPEN INNOVATION",
];

export const OFFICIAL_PROBLEM_STATEMENTS: ProblemStatement[] = [
  {
    id: "PC-AI-01",
    domain: "AI / ML",
    title: "Vernacular Voice Assistant for Essential Public Services",
    leadQuote:
      '"Essential digital services fail millions when interfaces speak only one language and demand multi-step form literacy. Design a voice-first guide that speaks the citizen’s tongue and walks them safely through every screen."',
    summary:
      "Millions of non-English-speaking citizens and elderly users struggle to navigate government portals, banking apps, or hospital booking websites due to language barriers and complex multi-step digital forms. Design an AI-driven vernacular voice interface that guides users step-by-step through essential public services.",
    challengeBrief:
      "Public welfare portals, banking apps, railway reservations, and hospital OPD registration systems increasingly default to English-heavy, multi-screen web forms. For non-English-speaking citizens and senior citizens, unfamiliar jargon, CAPTCHAs, and document upload steps cause high drop-off rates or forced dependency on middlemen. Your challenge is to conceptualize an AI-driven vernacular voice interface—combining speech recognition, intent parsing, and step-by-step guided walkthroughs—that empowers users to complete essential public service workflows independently and safely.",
    realWorldContext:
      "Across urban and semi-urban India, citizens frequently visit cyber cafes or pay informal agents just to book a hospital slot, check pension status, or submit a utility grievance. Existing screen readers merely read raw English labels aloud rather than translating intent into conversational regional guidance with error prevention.",
    beneficiaries:
      "Non-English-speaking citizens, senior citizens, first-time digital service users.",
    expectedSolution:
      "No working code is required for this 1-hour pitch. Present a clear conceptual architecture covering: (1) multilingual ASR/TTS and intent-mapping pipeline, (2) a non-intrusive overlay or companion assistant UX that breaks complex forms into voice-guided micro-steps, (3) privacy/consent safeguards for sensitive citizen data, and (4) realistic feasibility across low-bandwidth smartphones.",
    focusAreas: [
      "Multilingual speech-to-intent pipeline supporting regional dialects and code-mixed speech (e.g., Hinglish, Marathi, Tamil).",
      "Step-by-step guided form overlay that translates technical fields into plain spoken questions with confirmation readbacks.",
      "Built-in error recovery and scam-guard prompts before sensitive actions like OTP entry or fee payment.",
      "Lightweight edge/cloud architecture optimized for entry-level Android devices and intermittent connectivity.",
      "Accessibility-first UX for elderly users with visual cues, slow-speech mode, and family-assisted fallback.",
    ],
    status: "Active",
    isOfficial: true,
  },
  {
    id: "PC-AI-02",
    domain: "AI / ML",
    title: "Real-Time Misinformation & Deepfake Context Checker for Messaging Apps",
    leadQuote:
      '"A doctored screenshot travels across fifty family groups before anyone pauses to ask if it is real. Propose a verification companion that surfaces credible context right at the moment of forwarding."',
    summary:
      "Doctored screenshots, manipulated videos, and misleading health or financial claims spread rapidly across family and community chat groups without an accessible way to verify authenticity. Propose an AI verification assistant that flags suspicious media or claims and surfaces credible context before forwarding.",
    challengeBrief:
      "End-to-end encrypted messaging apps have become primary news channels for millions of households, yet manipulated images, AI-cloned audio clips, out-of-context videos, and fabricated health or financial advisories circulate unchecked. Fact-checking websites require users to leave the chat, formulate search queries, and interpret dense articles—friction almost nobody takes before hitting Forward. Design an accessible AI verification assistant that lets users inspect suspicious messages, detects manipulation signals, and presents plain-language credibility context prior to sharing.",
    realWorldContext:
      "During public health scares, market scams, or local civic rumors, forwarded screenshots of fake bank notices or edited news tickers trigger panic and financial loss, disproportionately impacting senior citizens and tightly knit community groups.",
    beneficiaries:
      "Everyday smartphone users, senior citizens, online community groups.",
    expectedSolution:
      "Deliver a 10-slide conceptual pitch outlining the end-to-end verification workflow—from one-tap forward-to-check or share-sheet invocation to multimodal claim extraction, reverse-media matching, and neutral verdict cards. Clearly explain how your design respects user privacy and avoids false censorship.",
    focusAreas: [
      "Frictionless trigger flow (share-sheet bot or on-device pre-forward check) requiring zero technical expertise.",
      "Multimodal analysis pipeline combining OCR claim extraction, reverse image/video frame search, and deepfake artifact cues.",
      "Transparent verdict card showing confidence level, original source timestamp, and concise multilingual explanation.",
      "Privacy-preserving design ensuring personal chats are never scraped or stored without explicit user submission.",
      "Human-in-the-loop escalation linking viral hoaxes to verified public fact-check databases and official advisories.",
    ],
    status: "Active",
    isOfficial: true,
  },
  {
    id: "PC-DS-01",
    domain: "DATA SCIENCE",
    title: "Street-Level Air Quality & Urban Heat Island Decision Dashboard",
    leadQuote:
      '"A single city-wide AQI number hides the choking dust outside a school gate and the heat trap at a transit junction. Build a hyperlocal data-science dashboard that turns micro-climate spikes into targeted civic action."',
    summary:
      "City residents, schools, and urban planners rely on coarse city-wide AQI averages that hide severe localized pollution spikes and heat pockets near construction zones, traffic junctions, and industrial corridors. Design a data-driven hyperlocal monitoring and decision dashboard that identifies hotspots and recommends targeted interventions.",
    challengeBrief:
      "Metropolitan cities often rely on a handful of sparse regulatory air-quality stations, reporting a single neighborhood average that masks dangerous PM2.5 plumes and urban heat island (UHI) pockets along arterial roads, construction sites, and dense concrete wards. Schools, outdoor workers, and municipal planners lack street-level visibility to time outdoor activities or deploy cooling and dust-mitigation measures. Propose a data science framework and decision dashboard fusing heterogeneous environmental datasets to model hyperlocal hotspots and simulate actionable interventions.",
    realWorldContext:
      "Morning school assemblies and evening commutes frequently coincide with localized traffic idling and construction dust spikes that never trigger city-wide alerts, while vulnerable elders face extreme localized heat stress in low-canopy wards.",
    beneficiaries:
      "Urban residents, schools, public health officials, city planners.",
    expectedSolution:
      "Present your analytical pipeline and dashboard design clearly: data fusion (low-cost sensors, satellite LST, traffic/weather feeds), spatial interpolation/hotspot clustering, health-risk advisories for schools/residents, and a planner view simulating tree-cover or traffic-rerouting impact.",
    focusAreas: [
      "Multi-source data fusion combining sparse reference monitors, low-cost IoT nodes, satellite land-surface temperature, and traffic density.",
      "Spatial-temporal hotspot modeling (kriging/ML regression) to estimate street-level AQI and heat index every hour.",
      "Actionable public alert layer tailored for schools, elder-care homes, and outdoor workers (safe-hour recommendations).",
      "Planner 'What-If' simulator quantifying impact of cool roofs, green corridors, misting, or construction-hour curbs.",
      "Data quality calibration pipeline handling sensor drift, missing intervals, and anomalous readings transparently.",
    ],
    status: "Active",
    isOfficial: true,
  },
  {
    id: "PC-DS-02",
    domain: "DATA SCIENCE",
    title: "Public Hospital OPD Queue & Bed Turnover Predictor",
    leadQuote:
      '"Patients wait from dawn outside overcrowded OPD counters while wards scramble with unpredictable discharge bottlenecks. Propose a predictive analytics model that brings clarity to queues and bed turnover."',
    summary:
      "Patients visiting government and charitable hospitals face multi-hour waiting times and uncertain ward availability because scheduling ignores seasonal illness surges and consultation duration patterns. Propose a predictive analytics and queue-optimization model to forecast patient inflow, reduce wait times, and improve bed turnover visibility.",
    challengeBrief:
      "Public and charitable hospitals handle massive outpatient (OPD) volumes daily, often using first-come-first-served paper tokens and static doctor rosters that fail during monsoon vector surges, winter respiratory spikes, or post-holiday backlogs. Meanwhile, inpatient wards experience artificial bed shortages when discharge clearances, housekeeping turnaround, and transfer approvals occur without predictive coordination. Design a data-driven forecasting and queue-optimization model that predicts department-wise OPD inflow, estimates dynamic wait times, and improves real-time bed turnover visibility.",
    realWorldContext:
      "Families travel hours from surrounding towns only to stand in chaotic queues without knowing whether they will be seen before OPD hours close, while overworked nursing stations spend precious time manually calling wards to locate vacant beds.",
    beneficiaries:
      "Hospital administrators, doctors, nursing staff, OPD patients.",
    expectedSolution:
      "In your 10-slide deck, articulate the predictive modeling approach (time-series inflow forecasting, consultation duration distributions, discharge readiness signals), queue-slotting logic that balances walk-ins vs. follow-ups, and an intuitive nursing/patient visibility interface.",
    focusAreas: [
      "Department-wise OPD arrival forecasting incorporating day-of-week, weather, local festival, and seasonal disease trends.",
      "Dynamic consultation-duration modeling to display realistic wait-time windows and stagger follow-up token slots.",
      "Ward bed-turnover prediction tracking pending lab clearances, discharge summaries, and sanitization turnaround SLAs.",
      "Triage-aware queue balancing ensuring urgent walk-ins and senior citizens are prioritized without starving routine queues.",
      "Low-friction hospital integration designed around existing registration desks, SMS token updates, and ward displays.",
    ],
    status: "Active",
    isOfficial: true,
  },
  {
    id: "PC-CS-01",
    domain: "CYBERSECURITY",
    title: "Malicious Browser Extension & OAuth App Permission Watchdog",
    leadQuote:
      '"One careless click on Sign in with Google or a free PDF extension can leave silent backdoors open for years. Propose a security watchdog that exposes over-privileged access and makes revocation effortless."',
    summary:
      "Everyday users frequently click 'Sign in with Google' or install free browser extensions for PDFs and coupons without realizing those tools retain persistent access to emails, cloud drives, and active sessions. Propose a security auditing tool that detects over-privileged tokens, flags risky extension behavior, and simplifies permission revocation.",
    challengeBrief:
      "Modern productivity relies heavily on browser extensions and third-party OAuth integrations ('Sign in with Google/Microsoft/GitHub'). Users routinely grant sweeping scopes—such as reading all emails, modifying cloud drive files, or inspecting every webpage visited—to seemingly harmless utilities like coupon finders, dark-mode toggles, or temporary AI wrappers. Even after the user stops using the tool, dormant OAuth tokens and silently updated extensions retain persistent access. Design a security watchdog that audits connected OAuth scopes and extension manifests, flags risky permission creep, and guides users through one-click remediation.",
    realWorldContext:
      "Legitimate browser extensions are frequently bought by malicious actors and pushed silent updates containing session-hijacking or ad-injection payloads, while forgotten OAuth apps expose student and corporate accounts during third-party breaches.",
    beneficiaries:
      "Students, professionals, everyday web users.",
    expectedSolution:
      "Present a practical cybersecurity architecture in your deck: how extension permissions/network behaviors and OAuth scopes are scored for risk, how silent ownership/update changes trigger alerts, and how non-technical users safely revoke access without breaking critical logins.",
    focusAreas: [
      "Unified risk inventory mapping both installed browser extensions and active third-party OAuth app grants in one view.",
      "Plain-English scope translator converting cryptic permissions (e.g., 'mail.readwrite') into clear real-world risk statements.",
      "Behavioral & manifest anomaly detection flagging sudden extension ownership transfers, new host permissions, or suspicious beacons.",
      "Dormancy & least-privilege scoring highlighting unused apps retaining high-risk tokens for 90+ days.",
      "Guided safe-revocation flow helping users remove risky tokens cleanly while preserving essential workspace integrations.",
    ],
    status: "Active",
    isOfficial: true,
  },
  {
    id: "PC-CS-02",
    domain: "CYBERSECURITY",
    title: "Real-Time Smishing & Fake Bank/Courier SMS Interceptor",
    leadQuote:
      '"A single urgent KYC suspension SMS or fake delivery link can drain a lifetime of savings in sixty seconds. Design a lightweight interceptor that inspects links safely and warns users in plain language before they tap."',
    summary:
      "Fraudulent text messages impersonating banks, KYC updates, electricity boards, and delivery services trick smartphone users into clicking credential-harvesting links. Design an on-device or lightweight filtering solution that verifies sender authenticity, inspects links safely, and warns users in clear language before interaction.",
    challengeBrief:
      "SMS phishing (smishing) attacks impersonating national banks, courier partners, electricity disconnections, and tax refunds bypass user skepticism using urgent language, spoofed sender headers, and shortened URLs that redirect to convincing credential-harvesting clones. Traditional spam blockers rely on static blocklists that miss newly registered phishing domains launched minutes before an attack campaign. Propose a real-time SMS and link-interception defense system that validates sender header authenticity, inspects destination URLs in isolation, and warns users in clear, calm language before any tap or OTP leak.",
    realWorldContext:
      "Scammers increasingly pair fake courier or KYC SMS messages with screen-sharing apps or APK sideloading links, targeting mobile banking users and elderly citizens who struggle to distinguish genuine 6-character sender IDs from lookalike traps.",
    beneficiaries:
      "Mobile banking users, senior citizens, everyday smartphone users.",
    expectedSolution:
      "Focus your pitch on defense-in-depth with minimal battery/privacy cost: on-device NLP urgency & impersonation detection, sender-registry verification (e.g., DLT header checks), safe URL unshortening/sandbox preview, and high-clarity warning UX.",
    focusAreas: [
      "On-device text classifier detecting social-engineering triggers (artificial urgency, KYC threats, prize lures, APK prompts).",
      "Sender ID & brand-impersonation verification checking official SMS header registries against message body claims.",
      "Zero-click link inspection unrolling shortened URLs and checking domain age, homoglyph spoofing, and TLS anomalies.",
      "Plain-language warning overlay explaining *why* a message is dangerous (e.g., 'Domain registered 2 hours ago, not your bank').",
      "Privacy-first architecture keeping personal OTPs and legitimate banking texts strictly on-device without cloud logging.",
    ],
    status: "Active",
    isOfficial: true,
  },
  {
    id: "PC-WD-01",
    domain: "WEB & APP DEV",
    title: "Transparent Event Budget, Receipt & Split-Expense Manager for Student Committees",
    leadQuote:
      '"Messy spreadsheets and missing chai-bill photos turn every college fest audit into a nightmare. Design a collaborative budget and receipt-ledger platform built for fast-moving student committees."',
    summary:
      "College fest teams and student clubs struggle with messy spreadsheets, unverified bills, delayed reimbursements, and unclear budget visibility across multiple coordinators and vendors. Develop a collaborative web/app platform with approval workflows, receipt-linked expense tracking, category budget caps, and real-time audit summaries.",
    challengeBrief:
      "Running a technical fest or student club involves dozens of parallel purchases—stage fabrication, printing, hospitality, prizes, and vendor advances—managed across multiple student coordinators using personal UPI accounts and scattered WhatsApp bill photos. Treasurers and faculty coordinators face mismatched spreadsheets, duplicate claims, budget overruns discovered too late, and painful post-event reimbursement delays. Design a collaborative web/mobile platform providing category budget caps, receipt-linked expense logging, multi-tier approval workflows, and one-click audit-ready financial summaries.",
    realWorldContext:
      "During peak fest week, coordinators make urgent cash/UPI payments on the ground without real-time visibility into how much remains in the Sponsorship, Logistics, or Hospitality buckets—leading to out-of-pocket disputes weeks later.",
    beneficiaries:
      "College fest committees, student clubs, treasurers, faculty coordinators.",
    expectedSolution:
      "Present a clean product & system architecture covering role-based permissions (Coordinator, Treasurer, Faculty Head), mobile-first bill capture with duplicate/budget-cap checks, split-advance settlement, and exportable audit reports.",
    focusAreas: [
      "Department & category budget envelopes with automated soft warnings at 80% spend and hard locks at 100%.",
      "Mobile receipt-first logging capturing bill photo, GST/vendor details, UPI ref ID, and OCR amount verification.",
      "Role-based approval pipeline (Coordinator submit -> Treasurer verify -> Faculty sign-off) with clear status tracking.",
      "Advance & split-expense ledger tracking petty cash issued, bills settled, and exact net reimbursement per member.",
      "One-click audit-ready export generating categorized PDF/CSV statements with hyperlinked receipt proofs.",
    ],
    status: "Active",
    isOfficial: true,
  },
  {
    id: "PC-WD-02",
    domain: "WEB & APP DEV",
    title: "Offline-First Monsoon, Flood & Emergency SOS Companion App",
    leadQuote:
      '"When floodwaters rise and cell towers go dark, cloud-dependent emergency apps fail right when lives depend on them. Design an offline-first SOS companion powered by cached ward maps and local peer-to-peer relays."',
    summary:
      "During severe waterlogging, extreme weather, or network blackouts, residents lose cellular connectivity and lack reliable access to nearby shelters, verified emergency contacts, and local volunteer help. Design an offline-first mobile app featuring cached ward maps, peer-to-peer SOS signaling, and community safety check-ins.",
    challengeBrief:
      "Severe urban flooding, cyclones, and power outages routinely knock out mobile data towers just as residents need evacuation routes, elevated shelter locations, medical aid contacts, and family status updates. Conventional map and messaging apps become unusable screens once connectivity drops. Design an offline-first emergency companion app that pre-caches ward-level terrain, shelter, and hospital maps; supports low-power Bluetooth/Wi-Fi Direct peer-to-peer SOS hopping; and synchronizes safety check-ins automatically whenever any device regains a brief signal.",
    realWorldContext:
      "In low-lying coastal and monsoon-prone neighborhoods, trapped commuters and elderly residents often cannot broadcast their exact location or confirm whether nearby relief centers still have capacity and dry access routes.",
    beneficiaries:
      "Urban commuters, flood-prone neighborhood residents, local relief volunteers.",
    expectedSolution:
      "Present a clear offline-resilient technical design: compact vector map caching, store-and-forward P2P mesh/BLE packet relaying, battery-saving emergency beacon mode, and verified relief-volunteer coordination without requiring constant internet.",
    focusAreas: [
      "Pre-cached offline ward maps marking relief shelters, hospitals, elevated safe zones, and historical flood-prone pockets.",
      "Delay-tolerant P2P SOS & status relay using Bluetooth Low Energy / Wi-Fi Direct to hop alerts toward connected devices.",
      "Ultra-low-battery emergency mode broadcasting essential medical needs, headcount, and last-known GPS coordinates.",
      "Verified community check-in & shelter-capacity board updating incrementally via tiny SMS or opportunistic data sync.",
      "High-contrast, panic-proof one-thumb UI usable in heavy rain, low light, and high-stress situations.",
    ],
    status: "Active",
    isOfficial: true,
  },
  {
    id: "PC-WD-03",
    domain: "WEB & APP DEV",
    title: "Elderly Medication Adherence & Family Caregiver Alert App",
    leadQuote:
      '"Managing five daily prescriptions gets confusing fast, and working children shouldn’t have to guess whether their parents took morning doses safely. Build an empathetic adherence and caregiver alert companion."',
    summary:
      "Senior citizens living independently or managing multiple daily prescriptions often miss doses or take duplicate medication, leaving working family members without real-time reassurance. Build an accessible mobile app with visual/voice reminders, simple dose confirmation, and automated alerts for family caregivers.",
    challengeBrief:
      "Elderly patients managing diabetes, hypertension, or post-surgical recovery frequently juggle multiple lookalike tablets across morning, afternoon, and night schedules—often before or after meals. Standard alarm apps are easily dismissed and forgotten, leading to missed doses or dangerous double-dosing, while working family caregivers living in different cities remain anxious. Design an elder-first medication adherence and caregiver alert application featuring large visual pill cards, spoken regional-language reminders, effortless one-tap or photo confirmation, and smart escalation alerts to caregivers.",
    realWorldContext:
      "When prescriptions change after a clinic visit, seniors often mix old and new strips; existing health apps overwhelm them with tiny fonts, complex charts, and intrusive ad-filled screens.",
    beneficiaries:
      "Senior citizens, chronic-care patients, working family caregivers.",
    expectedSolution:
      "Your pitch deck should highlight radical simplicity for the senior user paired with smart peace-of-mind controls for the caregiver: remote schedule updates, pill-color/shape visual cues, snooze-to-escalate thresholds, and refill alerts.",
    focusAreas: [
      "Zero-clutter senior interface featuring large pill-shape/color visuals, meal-time icons, and voice-guided prompts.",
      "One-tap 'Taken' confirmation (with optional pill-strip photo check) preventing accidental double-dosing.",
      "Remote caregiver portal allowing family members to update prescriptions, dosages, and doctor notes from afar.",
      "Tiered smart alerts notifying caregivers only after missed-dose grace windows expire, plus automated refill reminders.",
      "Emergency health card accessible from the lock screen showing allergies, blood group, and primary physician contact.",
    ],
    status: "Active",
    isOfficial: true,
  },
  {
    id: "PC-OI-01",
    domain: "OPEN INNOVATION",
    title: "Open Innovation (Wildcard Track)",
    leadQuote:
      '"Have a bold, original problem worth solving that sits outside the predefined tracks? Claim the Wildcard slot, prove why the pain is urgent, and pitch a grounded 1-hour technical blueprint."',
    summary:
      "Identify any genuine, pressing real-world problem—across education, healthcare, sustainability, campus life, accessibility, or local commerce—and pitch an original, practical technology-driven solution of your choice. Teams selecting this track must clearly justify why the problem matters and demonstrate technical feasibility within the 1-hour preparation window. (Mandatory Slide 1 Rule: List PC-OI-01 as Problem Statement ID and Open Innovation as Selected Domain.)",
    challengeBrief:
      "Not every transformative idea fits neatly into a predefined prompt. The Open Innovation Wildcard Track invites squads to identify an authentic, high-impact real-world challenge—across sustainability, campus operations, rural/local commerce, accessibility, civic tech, or healthcare—and craft an original, technically feasible solution blueprint within the 1-hour sprint. Judges will scrutinize problem validation just as heavily as solution design: vague buzzwords or AI-for-the-sake-of-AI pitches will lose marks to crisp, grounded engineering ideas with clear beneficiaries and realistic implementation paths.",
    realWorldContext:
      "Many winning competition ideas emerge directly from lived campus frustrations, neighborhood inefficiencies, or overlooked accessibility gaps observed firsthand by students.",
    beneficiaries:
      "Defined by the participating team based on their chosen real-world problem.",
    expectedSolution:
      "Within your 9–10 slide deck, dedicate extra clarity on Slide 3 to proving the problem exists with concrete evidence/scenarios, then walk judges cleanly through your system architecture, user workflow, differentiation, and realistic deployment roadmap. Mandatory Slide 1 Rule: Enter PC-OI-01 as Problem Statement ID and Open Innovation as Selected Domain.",
    focusAreas: [
      "Sharp problem definition backed by real-world scenarios, affected user personas, and measurable pain points.",
      "Clear technical architecture showing realistic APIs, data flows, hardware/software stack, and edge-case handling.",
      "Strong differentiation explaining why existing tools or manual workarounds fail to solve this gap.",
      "Grounded feasibility & resource plan detailing cost, adoption barriers, and realistic MVP rollout.",
      "Mandatory Slide 1 compliance: explicitly state PC-OI-01 as Problem Statement ID and Open Innovation as Selected Domain.",
    ],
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
  badge: "MANDATORY STRUCTURE" | "CORE CONTENT" | "OPTIONAL SLIDE" | "MANDATORY SLIDE";
  requirement: "Mandatory" | "Recommended" | "Optional";
  details: string;
  bullets: string[];
}

export const TEN_SLIDE_STRUCTURE: SlideSpec[] = [
  {
    slideNumber: 1,
    title: "Idea Identification",
    badge: "MANDATORY STRUCTURE",
    requirement: "Mandatory",
    details:
      "Problem Statement ID, Idea Name, Selected Domain, and Reason for choosing. (For Wildcard: enter PC-OI-01 & Open Innovation.)",
    bullets: [
      "Problem Statement ID (e.g., PC-AI-01 or PC-OI-01)",
      "Idea Name & Selected Domain",
      "Reason for choosing the problem",
    ],
  },
  {
    slideNumber: 2,
    title: "Team Introduction",
    badge: "MANDATORY STRUCTURE",
    requirement: "Mandatory",
    details: "Team Name, Team Members (2–3 members), and individual Roles.",
    bullets: [
      "Team Name (2–3 members only)",
      "Team Members & Assigned Roles",
    ],
  },
  {
    slideNumber: 3,
    title: "Introduction & Problem Understanding",
    badge: "CORE CONTENT",
    requirement: "Recommended",
    details: "Background, affected users, and why solving this problem matters.",
    bullets: [
      "Problem background & context",
      "Affected users & real-world importance",
    ],
  },
  {
    slideNumber: 4,
    title: "Proposed Solution",
    badge: "CORE CONTENT",
    requirement: "Recommended",
    details: "Idea overview, solution approach, and key product features.",
    bullets: [
      "Proposed idea & solution approach",
      "Key features & user workflow",
    ],
  },
  {
    slideNumber: 5,
    title: "Technology & Implementation",
    badge: "CORE CONTENT",
    requirement: "Recommended",
    details: "Technologies, tools, technical approach, and end-to-end workflow.",
    bullets: [
      "Technologies, tools & frameworks",
      "Technical approach & system architecture",
    ],
  },
  {
    slideNumber: 6,
    title: "Innovation & Uniqueness",
    badge: "CORE CONTENT",
    requirement: "Recommended",
    details: "Unique features, creativity, and differentiation from alternatives.",
    bullets: [
      "Unique features & creativity",
      "Differentiation from existing solutions",
    ],
  },
  {
    slideNumber: 7,
    title: "Feasibility & Impact",
    badge: "CORE CONTENT",
    requirement: "Recommended",
    details: "Practicality, required resources, expected benefits, and beneficiaries.",
    bullets: [
      "Practicality & required resources",
      "Expected benefits & target beneficiaries",
    ],
  },
  {
    slideNumber: 8,
    title: "Future Scope & Conclusion",
    badge: "CORE CONTENT",
    requirement: "Recommended",
    details: "Future improvements, scalability roadmap, and concise summary.",
    bullets: [
      "Future improvements & scalability",
      "Concise closing summary",
    ],
  },
  {
    slideNumber: 9,
    title: "Additional Content",
    badge: "OPTIONAL SLIDE",
    requirement: "Optional",
    details: "Prototype mockups, architecture diagrams, wireframes, or research data.",
    bullets: [
      "UI mockups, architecture diagrams, research, or supporting visuals",
    ],
  },
  {
    slideNumber: 10,
    title: "Thank You",
    badge: "MANDATORY SLIDE",
    requirement: "Mandatory",
    details: "Closing Thank You message and readiness for Judges' Q&A.",
    bullets: [
      "Thank You message & opening for Judges' Q&A",
    ],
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
