/**
 * Site-wide content. Every claim here traces to the approved résumé.
 * Edit this file to change copy; components read from it.
 */

export const site = {
  name: "Shruti Vinod Nair",
  shortName: "Shruti Nair",
  monogram: "SN",
  role: "Technical program manager, AI training data & evaluation",
  location: "Hyderabad, India",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://shrutivnair.vercel.app",
  email: "shrutinair.v.31@gmail.com",
  linkedin: "https://www.linkedin.com/in/shrutivnair/",
  github: "https://github.com/ShrutiVNair",
  resume: "/Shruti_Vinod_Nair_Resume.pdf",
  description:
    "Shruti Vinod Nair runs delivery for the data that trains and tests coding agents: benchmark tasks, quality gates, rubrics and the contributor teams behind them. Based in Hyderabad, open to program, delivery and AI evaluation roles.",
  availability: "Open to program, delivery and AI evaluation roles · India or remote",
} as const;

export const hero = {
  eyebrow: "AI training data · benchmarks · model evaluation",
  headline: ["I build the tests", "AI agents have to", "pass."],
  lede:
    "I run delivery for coding-agent benchmarks and training data: I design the tasks, set the gates every task must clear, decide accept, rework or reject on each benchmark run, and lead the people who write them.",
  primaryCta: { label: "See selected work", href: "#work" },
  secondaryCta: { label: "Download résumé", href: site.resume },
};

export const about = {
  title: "The quality gate is the job.",
  paragraphs: [
    "Most of my work sits between a model team that needs hard, trustworthy tasks and a pool of engineers who write them. I turn a research brief into guidelines, a pipeline and a tracker; I read every benchmark run; and I decide what ships.",
    "I came to this through the work itself. At Turing I wrote computer-use training data and graded agent trajectories. At Deccan AI I designed SWE-bench-style tasks and became SuperQC, the last check before a dataset ships, then was promoted to run four coding-agent data programs. I was promoted twice in five months.",
    "Before AI data I was a business analyst on airline SaaS products and an MLOps intern on AWS, so I am at home between engineers, researchers and clients, and I like writing the document everyone ends up working from.",
  ],
  facts: [
    { label: "Based in", value: "Hyderabad, India" },
    { label: "Experience", value: "~3 years full-time" },
    { label: "Education", value: "B.Tech CSE, NIIT University" },
    { label: "Looking for", value: "Program, delivery & AI eval roles" },
  ],
};

/** Verified numbers only. Source: approved résumé (Dec 2026). */
export const impact = [
  { value: "4", unit: "programs", label: "Coding-agent data programs run at once, from pilot to close-out" },
  { value: "100+", unit: "repositories", label: "Private repositories sourced and vetted for one benchmark" },
  { value: "100+", unit: "contributors", label: "Freelancers and annotators managed across programs" },
  { value: "2", unit: "promotions", label: "In five months: AI Ops Associate → SuperQC → Technical Associate PM" },
];

export type Role = {
  org: string;
  title: string;
  start: string; // YYYY-MM
  end: string; // YYYY-MM
  place: string;
  kind: "ai" | "product" | "eng";
  summary: string;
  marks?: { at: string; label: string }[];
};

export const journey: Role[] = [
  {
    org: "Deccan AI",
    title: "Technical Associate Project Manager",
    start: "2026-04",
    end: "2026-12",
    place: "Hyderabad",
    kind: "ai",
    summary:
      "Ran delivery across four coding-agent data programs for frontier AI labs, from kick-off and pilot through scaling and close-out. Led task authors, QC reviewers and 100+ freelance contributors.",
  },
  {
    org: "Deccan AI",
    title: "AI Operations Associate → SuperQC",
    start: "2025-11",
    end: "2026-03",
    place: "Hyderabad",
    kind: "ai",
    summary:
      "Designed SWE-bench and Terminal-bench style tasks, graded model trajectories against rubrics, built SFT micro-datasets for coding models, and as SuperQC gave final sign-off before datasets shipped.",
  },
  {
    org: "Turing",
    title: "Freelance Prompt Engineer & Python Developer",
    start: "2025-02",
    end: "2025-11",
    place: "Remote",
    kind: "ai",
    summary:
      "Built computer-use agent training data, scored agent trajectories, and reviewed RLHF and SFT outputs for reasoning and code quality on projects for major model labs. Promoted to Peer Reviewer.",
  },
  {
    org: "FlyNava Technologies",
    title: "Business Analyst",
    start: "2023-08",
    end: "2024-12",
    place: "Bengaluru",
    kind: "product",
    summary:
      "Wrote BRDs, specs and user stories for airline SaaS (revenue management, dynamic pricing, interline). Supported RFPs, proofs of concept and rollouts for airline clients.",
  },
  {
    org: "Genpact",
    title: "MLOps Intern",
    start: "2023-01",
    end: "2023-11",
    place: "Bengaluru",
    kind: "eng",
    summary:
      "Built and supported AWS SageMaker pipelines from training to deployment; containerised ML workloads with Docker and supported CI/CD.",
  },
  {
    org: "Hindustan Aeronautics Limited",
    title: "IT Intern",
    start: "2022-06",
    end: "2022-07",
    place: "Nashik",
    kind: "eng",
    summary: "Queried the IFS ERP system with SQL for operational reporting and validation.",
  },
];

export const capabilities = [
  {
    title: "Evaluation design",
    line: "Making tasks that measure something real, and can't be gamed.",
    items: [
      "SWE-bench / Terminal-bench style task design",
      "Oracle and no-op gates, F2P / P2P validation",
      "Trajectory grading and failure analysis",
      "Difficulty calibration, reward-hacking review",
      "Rubrics and LLM-as-a-judge",
    ],
    evidence: [
      { label: "FrontierSWE quality review", href: "/work/frontierswe" },
      { label: "Grading agents", href: "/work/grading-agents" },
    ],
  },
  {
    title: "Program delivery",
    line: "Taking a brief from kick-off to a handed-over dataset.",
    items: [
      "Execution plans, pipelines and trackers",
      "Accept / rework / reject decisions and rework briefs",
      "Timeline-risk and stakeholder reporting",
      "Turning post-mortems into process",
    ],
    evidence: [
      { label: "DeepSWE delivery", href: "/work/deepswe" },
      { label: "Starting ProdSWE & CSF", href: "/work/new-programs" },
    ],
  },
  {
    title: "Contributor operations",
    line: "Running a 100+ person expert workforce without losing quality.",
    items: [
      "Screening, onboarding and training",
      "Annotator and QC guidelines",
      "Allocation, time tracking, payment batches",
      "Per-expert reports to sourcing partners",
    ],
    evidence: [{ label: "DeepSWE delivery", href: "/work/deepswe" }],
  },
  {
    title: "Technical foundation",
    line: "Enough engineering to read the harness, not just the dashboard.",
    items: [
      "Python, Bash, SQL; Pandas, NumPy",
      "Docker, Git, CI/CD, Linux; AWS SageMaker",
      "Harbor task format, Claude Code skills",
      "LangChain / LangGraph, FastAPI, Streamlit",
      "Power BI, MongoDB, Excel",
    ],
    evidence: [{ label: "Experiments", href: "/#experiments" }],
  },
];

export const nav = [
  { label: "Work", href: "/#work" },
  { label: "Journey", href: "/#journey" },
  { label: "Capabilities", href: "/#capabilities" },
  { label: "Contact", href: "/#contact" },
];
