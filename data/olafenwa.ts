export interface ProjectImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Project {
  slug: string;
  title: string;
  description: string;
  tags: string[];
  year?: string;
  url?: string;
  repo?: string;
  repoLabel?: string;
  images?: ProjectImage[];
  details: string[];
  featured?: boolean;
  hidden?: boolean;
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  description?: string;
  projectSlug?: string;
}

export interface SocialLink {
  label: string;
  url: string;
}

export interface PortfolioData {
  name: string;
  role: string;
  headline: string;
  bio: string;
  email: string;
  twitter: string;
  availableForWork: boolean;
  social: SocialLink[];
  skills: Record<string, string[]>;
  projects: Project[];
  experience: Experience[];
}

const projects: Project[] = [
  {
    slug: "exitguard",
    title: "ExitGuard",
    featured: true,
    description:
      "A Solana trading dashboard that flags positions without a stop-loss and orders left open after a trade ends.",
    tags: ["React", "TypeScript", "Node.js", "Solana"],
    year: "2026",
    url: "https://exitguard.vercel.app/",
    repo: "https://github.com/lightd9/exitguard",
    images: [
      {
        src: "/projects/exitguard-positions.png",
        alt: "Demo positions showing stop-loss coverage and linked orders for a SOL long",
        width: 1536,
        height: 810,
      },
      {
        src: "/projects/exitguard-review.png",
        alt: "Exit review showing the position to close and two orders to cancel after the close",
        width: 1536,
        height: 810,
      },
      {
        src: "/projects/exitguard-home.png",
        alt: "ExitGuard home page with the three supported trading platforms",
        width: 1366,
        height: 720,
      },
    ],
    details: [
      "Phoenix Trade and Solflare Perps can show the same position. I reconcile their account data before combining it with GMTrade positions so traders see their actual exposure.",
      "I split a GMTrade exit into two steps. ExitGuard confirms the position has closed before offering to cancel its remaining orders, so a failed close doesn’t remove the stop-loss.",
      "I built a wallet-free demo where you can interrupt cleanup, resume it and check the final receipt to see which orders were cancelled.",
    ],
  },
  {
    slug: "layer-21",
    title: "Layer 21",
    featured: true,
    description:
      "APIs that let Nigerian businesses issue invoices, track payments and report to the Nigeria Revenue Service from their own software.",
    tags: ["TypeScript", "Next.js", "Node.js", "REST", "SQL", "Tailwind CSS"],
    year: "2026",
    url: "https://layer21.com.ng/",
    repo: "https://github.com/lightd9/layer21-ng",
    repoLabel: "Site Repo",
    images: [
      {
        src: "/projects/layer21-1.png",
        alt: "Layer 21 website introducing its e-invoicing services",
        width: 1892,
        height: 891,
      },
      {
        src: "/projects/layer21-2.png",
        alt: "Operations dashboard preview with invoice statuses, ERP connections and a retry queue",
        width: 1586,
        height: 773,
      },
      {
        src: "/projects/layer21-3.png",
        alt: "Integration options for accounting systems including SAP, Odoo and QuickBooks",
        width: 1896,
        height: 796,
      },
    ],
    details: [
      "I built REST endpoints for invoice creation and payment tracking so businesses can keep using their own billing software to submit invoices for reporting.",
      "I modelled invoices and payments in SQL and connected the API to payment gateways. A business can follow a payment back to the invoice it settles.",
      "I put access checks in the backend shared by the web and mobile apps. Both clients use the same rules for who can view or change a record.",
    ],
  },
  {
    slug: "agent-cfo",
    title: "Agent CFO",
    featured: true,
    description:
      "A treasury agent that sells NVIDIA research briefs for test USDC on Base Sepolia, then splits each sale between cash, debt and simulated stock.",
    tags: ["Next.js", "TypeScript", "Solidity", "x402", "Base Sepolia"],
    year: "2026",
    url: "https://agent-cfo-six.vercel.app/",
    repo: "https://github.com/lightd9/agent-cfo",
    images: [
      {
        src: "/projects/agent-cfo-home.png",
        alt: "Agent CFO home page introducing the treasury allocation policy",
        width: 1536,
        height: 864,
      },
      {
        src: "/projects/agent-cfo-brief.png",
        alt: "NVIDIA research brief preview with a price of 5 test USDC on Base Sepolia",
        width: 1536,
        height: 864,
      },
      {
        src: "/projects/agent-cfo-earnings.png",
        alt: "Treasury dashboard showing a confirmed payment and its split across reserves, debt and test stock",
        width: 1536,
        height: 864,
      },
    ],
    details: [
      "I tied each x402 payment to a specific report revision. If delivery fails, the buyer can recover the exact brief it paid for without a second charge.",
      "I kept allocation decisions out of the language model. A worker reserves 50% of each sale, pays down debt with up to 30% and puts the rest into test stock.",
      "I enforced a 40% loan-to-value ceiling in the vault contract. Only the operator can borrow, and stale collateral prices pause borrowing.",
    ],
  },
  {
    slug: "atlas",
    title: "Atlas Learning",
    featured: true,
    description:
      "91 teachers across 14 UK schools use Atlas for training. Parents have their own courses, and headteachers can track staff progress.",
    tags: ["Next.js", "TypeScript", "React", "PostgreSQL", "Prisma", "Vitest"],
    year: "2026",
    url: "https://cbt.atlassupport.co.uk/",
    repo: "https://github.com/lightd9/atlas-learning-platform",
    images: [
      {
        src: "/projects/atlas-admin.jpg",
        alt: "Atlas admin overview showing 14 active schools, 91 teachers and 12 published courses",
        width: 1164,
        height: 667,
      },
      {
        src: "/projects/atlas1.png",
        alt: "Atlas course catalogue with training recommendations for school staff",
        width: 1892,
        height: 901,
      },
      {
        src: "/projects/atlas2.png",
        alt: "Atlas sign-in page for returning learners",
        width: 1916,
        height: 902,
      },
    ],
    details: [
      "I built the course editor and school access controls. Staff and parents can have different course lists, so schools can share a lesson with one audience without publishing it to everyone.",
      "I saved each teacher’s place in the video separately from the sections they watched. They can resume a lesson later, and replaying five minutes never counts as ten because the server merges overlapping segments.",
      "I scoped progress reports to the headteacher’s school on the server. Each school can follow its own teachers’ progress while sharing the same platform.",
    ],
  },
  {
    slug: "ivaccess",
    title: "IVACCESS",
    description:
      "Event hosts use IVACCESS to send digital invitations, track RSVPs and check guests in at the door.",
    tags: ["React", "Vite"],
    year: "2026",
    url: "https://www.theivaccess.com/",
    images: [
      {
        src: "/projects/ivaccess1.png",
        alt: "IVACCESS event hosting site with web and mobile app options",
        width: 1892,
        height: 911,
      },
      {
        src: "/projects/ivaccess2.png",
        alt: "IVACCESS overview of digital invitations and event access",
        width: 1880,
        height: 907,
      },
      {
        src: "/projects/ivaccess3.png",
        alt: "Invitations dashboard grouped by event, with guest search and RSVP statuses",
        width: 1897,
        height: 877,
      },
    ],
    details: [
      "I built the React interface hosts use to create an event, send invitations and follow responses across devices.",
      "I grouped invitations by event and showed seat counts and RSVP status together. Hosts can see how many people a guest is bringing without opening each invitation.",
      "I gave the QR scanner its own view so door staff can check guests in on a phone without navigating the event setup screens.",
    ],
  },
  {
    slug: "form-automation-system",
    title: "Form Automation System",
    description:
      "A browser tool that tests KoboToolbox surveys with synthetic household and farming data.",
    tags: ["Python", "Selenium WebDriver"],
    year: "2026",
    repo: "https://github.com/lightd9/Kobotool-automation-script",
    details: [
      "I generated related answers together. For example, I split a household total across age groups so the individual counts add up when the form validates them.",
      "I used Selenium to fill the actual browser form rather than submitting data directly. That exercises the text fields, radio buttons and checkboxes a survey respondent encounters.",
    ],
  },
  {
    slug: "authentichain-api-gateway",
    title: "Authentichain API Gateway",
    description:
      "An API for tracing product ownership across registered organizations on Ethereum.",
    tags: [
      "TypeScript",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Ethers.js",
      "Solidity",
      "JWT",
      "bcryptjs",
    ],
    year: "2026",
    repo: "https://github.com/lightd9/Authentichain",
    details: [
      "I matched wallet addresses to organizations in PostgreSQL so a custody record can identify the businesses behind a transfer.",
      "I added a replay step for transfers missed while the event listener was offline. It checks the transaction hash and recipient before writing a record, so a restart doesn’t duplicate the history.",
      "I made verification flag gaps between owners and transfers to unregistered wallets. The response explains which check failed instead of returning just a yes or no.",
    ],
  },
  {
    slug: "smartscan-app",
    title: "SmartScan App",
    description:
      "A QR scanner that lets shoppers compare a product’s recorded journey with the seller in front of them.",
    tags: ["JavaScript", "Solidity", "React", "Vite", "Express", "PostgreSQL"],
    year: "2025",
    repo: "https://github.com/lightd9/SmartScan_Full_Code",
    details: [
      "I used the QR code as a lookup key, not proof of authenticity. The React scanner asks an Express API to check the serial number and custody history against the configured contract on the Sepolia test network.",
      "I moved registration confirmation to a background worker. It can recover a successful registration even if the browser closes before saving the transaction hash.",
      "I tested the difference between a shipment still in transit and a broken handoff. A dispatch awaiting receipt is valid, but a transfer to the wrong recipient gets flagged.",
    ],
  },
  {
    slug: "predicting-customer-churn",
    title: "Predicting Customer Churn",
    hidden: true,
    details: [],
    description:
      "An app that applies machine learning models to predict the likelihood of customer churn, with an interactive reporting interface.",
    tags: ["Python", "Machine Learning"],
    year: "2025",
    repo: "https://github.com/lightd9/Customer-Churn-Prediction",
  },
  {
    slug: "ledger-cli",
    title: "Ledger CLI",
    hidden: true,
    details: [],
    description:
      "Zero-dependency CLI tool for personal finance tracking. Parses bank CSV exports, generates reports, and syncs across devices via CRDTs.",
    tags: ["TypeScript", "Node.js", "SQLite"],
  },
];

export const portfolio: PortfolioData = {
  name: "Hassan Olafenwa",
  role: "Full-Stack Software Engineer",
  headline: "Cracked Software Engineer",
  bio: "I build robust systems and thoughtful interfaces.",
  email: "aolafenwa@gmail.com",
  availableForWork: true,
  twitter: "https://x.com/ol4fenwa/",
  social: [
    { label: "GitHub", url: "https://github.com/lightd9" },
    {
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/olafenwa-h-3a2434252/",
    },
    { label: "Resume", url: "/resume.pdf" },
  ],
  skills: {
    Languages: ["TypeScript", "JavaScript", "Python", "SQL", "Go", "Rust"],
    Frontend: ["React", "Next.js", "Vite", "Tailwind CSS", "HTML", "CSS"],
    "Backend & APIs": [
      "Node.js",
      "Express",
      "REST",
      "GraphQL",
      "JWT",
      "bcryptjs",
    ],
    Databases: ["PostgreSQL", "MySQL", "Prisma"],
    Blockchain: [
      "Solidity",
      "Ethereum",
      "Ethers.js",
      "Solana",
      "Base Sepolia",
      "x402",
    ],
    "Testing & cloud": ["Vitest", "Selenium WebDriver", "AWS", "Kubernetes"],
  },
  projects: projects.filter((project) => !project.hidden),
  experience: [
    {
      role: "Full Stack Developer",
      company: "Layer21",
      period: "Mar 2026 to present",
      projectSlug: "layer-21",
      description:
        "I own the APIs that businesses use to generate invoices, track payments and report to the Nigeria Revenue Service. I deploy releases and trace production issues from the web or mobile client through the API to the database.",
    },
    {
      role: "Software Engineer Intern (NYSC)",
      company: "NITDA Nigeria",
      period: "2025 to 2026",
      description:
        "I maintained internal tools used for data analysis. When a workflow broke, I worked with the engineers to reproduce the error and fix the underlying application code.",
    },
    {
      role: "Full-Stack Software Engineer",
      company: "Freelance",
      period: "2025",
      description:
        "I took client projects from requirements to deployment, building web and mobile interfaces, connecting them to APIs and supporting the apps after launch.",
    },
    {
      role: "Hardware Engineering Intern",
      company: "L.Cornerstone Technologies",
      period: "2024",
    },
    {
      role: "Commercial Data Analyst Intern",
      company: "Seven Up Bottling Company",
      period: "2024",
    },
    { role: "Lead Graphic Designer", company: "Genesis", period: "2022" },
  ],
};
