import {
  Landmark, Sparkles, Building2, Users, QrCode, Globe2,
} from "lucide-react";

export const CONTACT = {
  company: "AUM Sol Corp",
  tagline: "A Unite for Multiple Solutions",
  phone: "+91-9952842808",
  email: "r.hari@aumsolcorp.com",
  founder: "Hariharasubramanian R",
  logo: "/logo.png",
};

export const PRODUCTS = [
  {
    slug: "aum-atm",
    icon: Landmark,
    name: "AUM Unified ATM",
    tagline: "Cardless Banking",
    short: "Cardless, cloud-native cash withdrawal without limits.",
    headline: ["Banking Without Cards.", "Without Limits."],
    intro:
      "AUM Unified ATM reimagines cash access for the mobile-first era. Withdraw securely using your phone — no plastic, no skimming, no friction. Built on a resilient cloud core with bank-grade encryption.",
    accent: "#E0B357",
    features: [
      { title: "Cardless Withdrawal", desc: "Authenticate and withdraw cash using a secure mobile token or dynamic QR — no physical card required." },
      { title: "Cloud-Native Core", desc: "Elastic, always-on infrastructure with real-time reconciliation across every terminal." },
      { title: "Bank-Grade Security", desc: "End-to-end encryption, dynamic OTPs and fraud intelligence protect every transaction." },
      { title: "Unified Network", desc: "One interoperable network spanning banks, ATMs and mobile wallets." },
      { title: "Real-Time Monitoring", desc: "Live cash levels, uptime and health telemetry from a single dashboard." },
      { title: "Instant Settlement", desc: "Near-instant settlement and audit-ready transaction ledgers." },
    ],
    stats: [{ v: "99.99%", l: "Uptime" }, { v: "<3s", l: "Withdrawal" }, { v: "256-bit", l: "Encryption" }],
  },
  {
    slug: "aum-ai",
    icon: Sparkles,
    name: "AUM AI",
    tagline: "Prompt to Production",
    short: "Turn plain-language ideas into deployed, production software.",
    headline: ["Think It.", "Build It.", "Ship It."],
    intro:
      "AUM AI is a prompt-to-production platform. Describe what you want in natural language and watch it reason, generate the interface, wire the logic and deploy — bridging the gap between idea and live product.",
    accent: "#F5C560",
    dark: true,
    features: [
      { title: "Natural Language to App", desc: "Describe features in plain English; AUM AI plans, builds and iterates." },
      { title: "Full-Stack Generation", desc: "Generates UI, APIs and data models — not just snippets." },
      { title: "One-Click Deploy", desc: "From prompt to a live, shareable URL in minutes." },
      { title: "Human-in-the-Loop", desc: "Review, refine and steer the AI at every step." },
      { title: "Enterprise Guardrails", desc: "Security, compliance and brand rules baked into every build." },
      { title: "Continuous Iteration", desc: "Ship, learn and evolve with conversational updates." },
    ],
    stats: [{ v: "10x", l: "Faster Delivery" }, { v: "0", l: "Boilerplate" }, { v: "∞", l: "Iterations" }],
    pipeline: ["Create SaaS Dashboard", "AI Thinking...", "Generating UI...", "Deploying..."],
  },
  {
    slug: "aum-pms",
    icon: Building2,
    name: "AUM PMS",
    tagline: "Smart Property Management",
    short: "Manage customers, properties, leases and maintenance in one place.",
    headline: ["Every Property.", "Perfectly Managed."],
    intro:
      "AUM PMS is an intelligent property management suite. From tenants and leases to maintenance and invoicing, run your entire portfolio from one elegant dashboard with automated workflows and insightful reports.",
    accent: "#E0B357",
    features: [
      { title: "Customers", desc: "Unified profiles for owners, tenants and vendors." },
      { title: "Properties", desc: "Track every unit, occupancy and asset detail in real time." },
      { title: "Lease", desc: "Digital agreements, renewals and automated reminders." },
      { title: "Maintenance", desc: "Ticketing, scheduling and vendor coordination." },
      { title: "Invoices", desc: "Automated rent, dues and receipts with online payments." },
      { title: "Reports", desc: "Occupancy, revenue and portfolio analytics at a glance." },
    ],
    stats: [{ v: "40%", l: "Less Admin" }, { v: "100%", l: "Digital Leases" }, { v: "24/7", l: "Tenant Portal" }],
  },
  {
    slug: "aum-crm",
    icon: Users,
    name: "AUM CRM",
    tagline: "Sales Automation",
    short: "Automate your funnel from lead to closed-won.",
    headline: ["Close More.", "Chase Less."],
    intro:
      "AUM CRM automates the entire sales journey. Capture leads, nurture opportunities, generate proposals and close deals — with pipeline analytics that show exactly where revenue is won.",
    accent: "#F5C560",
    features: [
      { title: "Lead Capture", desc: "Omnichannel intake with automatic scoring and routing." },
      { title: "Pipeline Automation", desc: "Move deals through stages with smart triggers." },
      { title: "Proposals & Quotes", desc: "Generate branded proposals in seconds." },
      { title: "Analytics", desc: "Forecasts, conversion and rep performance dashboards." },
      { title: "Task Automation", desc: "Follow-ups, reminders and workflows on autopilot." },
      { title: "Integrations", desc: "Connect email, calendar, payments and more." },
    ],
    stats: [{ v: "+32%", l: "Win Rate" }, { v: "2x", l: "Faster Cycle" }, { v: "360°", l: "Customer View" }],
    funnel: ["Lead", "Opportunity", "Proposal", "Closed Won"],
  },
  {
    slug: "aum-pay",
    icon: QrCode,
    name: "AUM Pay",
    tagline: "Unified QR Payments",
    short: "One QR for every payment — instant, unified, effortless.",
    headline: ["One QR.", "Every Payment."],
    intro:
      "AUM Pay unifies UPI and digital payments behind a single, elegant QR experience. Accept payments instantly, reconcile automatically and delight customers with real-time confirmations.",
    accent: "#E0B357",
    features: [
      { title: "Unified QR", desc: "One code accepts every major UPI and wallet app." },
      { title: "Instant Settlement", desc: "Real-time confirmations and next-day payouts." },
      { title: "Smart Reconciliation", desc: "Auto-matched transactions and clean ledgers." },
      { title: "Merchant Dashboard", desc: "Track sales, refunds and trends live." },
      { title: "Secure by Design", desc: "PCI-aligned, tokenized and fraud-protected." },
      { title: "Effortless Onboarding", desc: "Go live in minutes, no hardware needed." },
    ],
    stats: [{ v: "Instant", l: "Confirmation" }, { v: "0%", l: "Setup Fee" }, { v: "50+", l: "Apps Supported" }],
  },
  {
    slug: "aum-globaltax",
    icon: Globe2,
    name: "AUM GlobalTax",
    tagline: "AI Tax Intelligence",
    short: "AI-powered tax intelligence across borders.",
    headline: ["Global Tax.", "Solved by AI."],
    intro:
      "AUM GlobalTax brings AI to multi-jurisdiction taxation. Navigate compliance across countries, automate filings and get an intelligent assistant that answers complex tax questions in plain language.",
    accent: "#F5C560",
    dark: true,
    features: [
      { title: "Multi-Country Compliance", desc: "Stay compliant across jurisdictions automatically." },
      { title: "AI Tax Assistant", desc: "Ask complex tax questions, get instant answers." },
      { title: "Automated Filing", desc: "Generate and file accurate returns on schedule." },
      { title: "Real-Time Rules", desc: "Always up to date with changing regulations." },
      { title: "Country Selector", desc: "Instantly switch tax context by region." },
      { title: "Audit Ready", desc: "Complete trails and documentation on demand." },
    ],
    stats: [{ v: "50+", l: "Countries" }, { v: "AI", l: "Powered" }, { v: "100%", l: "Audit Ready" }],
    countries: ["India", "USA", "UAE", "UK", "Singapore", "Germany", "Australia"],
  },
];

export const SERVICES = [
  { title: "BFSI Operations", desc: "End-to-end banking, financial services and insurance operations engineered for scale." },
  { title: "IT Services", desc: "Managed IT, infrastructure and support that keeps your business always-on." },
  { title: "Software Development", desc: "Bespoke, high-craft software built for performance and longevity." },
  { title: "Cloud Solutions", desc: "Secure, elastic cloud architecture and seamless migration." },
  { title: "AI Automation", desc: "Intelligent automation that removes friction and unlocks productivity." },
  { title: "Digital Transformation", desc: "Reimagine processes, products and experiences for the digital age." },
];

export const TRUSTED = ["Banks", "Financial Institutions", "Real Estate", "Businesses", "Government", "Startups"];

export const STATS = [
  { value: 25, suffix: "+", label: "Years Experience" },
  { value: 100, suffix: "+", label: "Projects Delivered" },
  { value: 6, suffix: "", label: "Innovative Products" },
  { value: 100, suffix: "%", label: "Customer Focus" },
];

export const WHY = [
  { title: "Experience", desc: "Decades of proven delivery across BFSI and enterprise IT." },
  { title: "Innovation", desc: "Products built at the frontier of AI and fintech." },
  { title: "Security", desc: "Bank-grade security engineered into every layer." },
  { title: "Scalability", desc: "Architecture that grows effortlessly with you." },
  { title: "Support", desc: "Dedicated partners invested in your success." },
];

export const TESTIMONIALS = [
  { quote: "AUM Sol Corp transformed our banking operations. Their cardless ATM network is a genuine leap forward.", name: "Rajesh Menon", role: "COO, Regional Bank" },
  { quote: "AUM AI took us from concept to a deployed product in days. It felt like magic, backed by real engineering.", name: "Sarah Thompson", role: "Founder, SaaS Startup" },
  { quote: "The PMS suite unified our entire portfolio. Reporting that used to take weeks is now instant.", name: "Anand Kumar", role: "Director, Real Estate Group" },
  { quote: "AUM Pay's unified QR simplified checkout for thousands of merchants. Settlement is seamless.", name: "Priya Nair", role: "Head of Payments, Retail Chain" },
];
