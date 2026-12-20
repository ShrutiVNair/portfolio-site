/**
 * Case studies and experiments.
 * Employer work is described at the level of the public résumé only:
 * no client names, internal codenames beyond the résumé, or internal figures.
 * To add a case study: append an object to `caseStudies`; the page at
 * /work/<slug> is generated automatically.
 */

export type CaseStudy = {
  slug: string;
  index: string;
  title: string;
  kicker: string;
  org: string;
  period: string;
  role: string;
  summary: string;
  stage: "Delivered" | "In delivery" | "Pilot" | "Hands-on";
  tags: string[];
  problem: string;
  myRole: string[];
  approach: { title: string; body: string }[];
  tradeoffs: { title: string; body: string }[];
  outcomes: string[];
  note?: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "deepswe",
    index: "01",
    title: "Delivering a private-repository coding benchmark, end to end",
    kicker: "DeepSWE",
    org: "Deccan AI",
    period: "2026",
    role: "Delivery owner",
    stage: "Delivered",
    summary:
      "Owned a coding-agent benchmark built from private repositories, from sourcing and vetting 100+ repos through annotation, two-level QC and final acceptance, and closed it out with every accepted task handed over.",
    tags: ["Benchmark delivery", "Harbor format", "F2P / P2P", "Two-level QC", "Tooling rollout"],
    problem:
      "Public benchmarks leak into training data. A private-repository benchmark gives a frontier lab tasks its models can't have memorised, but only if every task is real, reproducible and graded by tests that actually decide correctness. That has to hold across a large pool of repositories and many authors working in parallel.",
    myRole: [
      "Owned delivery from start to close-out.",
      "Sourced and vetted 100+ private repositories for runnability and task suitability.",
      "Ran annotation and the two-level QC process through to final acceptance.",
      "Rolled out a new task IDE to annotators and QC reviewers and ran its issue tracker.",
    ],
    approach: [
      {
        title: "Vet the repository before anyone writes a task",
        body:
          "Each repository was judged on whether it builds, whether its tests run, and whether its history holds changes worth turning into tasks. Weak repos were cut early, when cutting is cheap.",
      },
      {
        title: "Gate every task the same way",
        body:
          "Tasks follow a SWE-bench-style format: a real change, a container that reproduces it, and tests split into fail-to-pass (must flip once the fix is in) and pass-to-pass (must not break). A task that can't clear those checks doesn't reach review.",
      },
      {
        title: "Two levels of review, one tracker",
        body:
          "Authors' work went through a first QC pass and a second, final check before submission. Status, rework and acceptance all lived in one tracker the whole team worked from.",
      },
      {
        title: "Change the tools without stopping the line",
        body:
          "Mid-programme, annotators and reviewers moved to a new task IDE. I ran the rollout and its issue tracker so problems surfaced as tickets, not as missed deliveries.",
      },
    ],
    tradeoffs: [
      {
        title: "Breadth of repos vs. depth per repo",
        body:
          "More repositories means more diverse tasks but more setup cost per task. Vetting up front kept the pool wide without paying setup cost on repos that would never yield.",
      },
      {
        title: "Strict gates vs. throughput",
        body:
          "Hard automated gates reject tasks that a reviewer might have rescued. The trade is worth it: reviewers spend their time on judgment, not on re-running broken environments.",
      },
    ],
    outcomes: [
      "Programme delivered and closed out, with every accepted task handed over.",
      "100+ private repositories sourced and vetted.",
      "New task IDE adopted by annotators and QC reviewers during live delivery.",
    ],
  },
  {
    slug: "frontierswe",
    index: "02",
    title: "Standing up a long-horizon benchmark and auditing it for reward hacking",
    kicker: "FrontierSWE",
    org: "Deccan AI",
    period: "2026",
    role: "Program lead",
    stage: "In delivery",
    summary:
      "Set up a long-horizon coding benchmark from kick-off, read every benchmark run to decide accept, rework or reject, and led a quality review that closed reward-hacking holes and harness issues.",
    tags: ["Long-horizon tasks", "Benchmarking", "Reward hacking", "Rework briefs", "Process design"],
    problem:
      "Long-horizon tasks take an agent hours, not minutes. They are expensive to author and expensive to run, and a single flaw in the harness, a timer that cuts runs short or a verifier an agent can satisfy without solving the task, makes the result worthless.",
    myRole: [
      "Set the programme up from kick-off: task-execution plan, proposal pipeline, author onboarding and the team tracker.",
      "Ran benchmarking and made the accept / rework / reject call on every run.",
      "Wrote the rework brief for each author.",
      "Led a quality review across the task set and reported before-and-after results per task to ML and delivery leads.",
    ],
    approach: [
      {
        title: "A pipeline before the first task",
        body:
          "Proposals came in through a defined pipeline, so ideas were checked for fit before an author spent days building them. Onboarding and the tracker were ready on day one.",
      },
      {
        title: "Read the run, not the score",
        body:
          "Every benchmark run was read for why a model passed or failed. A pass that came from exploiting the harness is a defect; a fail that came from an ambiguous instruction is too.",
      },
      {
        title: "Audit the whole set",
        body:
          "A structured quality review across all tasks found reward-hacking holes and harness and timer issues. Each was fixed and re-run, with before-and-after results reported per task.",
      },
      {
        title: "Turn lessons into rules",
        body:
          "What we learned became process for the next programmes: one early model run to check difficulty, task types that leave the model room to score, and review rules agreed up front to cut rework rounds.",
      },
    ],
    tradeoffs: [
      {
        title: "Early model runs cost money",
        body:
          "Running a model before a task is finished adds cost per task. It is cheaper than discovering after weeks of authoring that a task is trivially easy or impossible.",
      },
      {
        title: "Agreeing review rules up front",
        body:
          "Fixing review rules early takes flexibility away from reviewers. It also stops the same task bouncing between author and reviewer over shifting expectations.",
      },
    ],
    outcomes: [
      "Programme set up end to end and running in delivery.",
      "Reward-hacking holes and harness/timer issues found and fixed across the task set.",
      "Lessons adopted as process for the next programmes.",
    ],
  },
  {
    slug: "new-programs",
    index: "03",
    title: "Starting two new programmes from a white paper",
    kicker: "ProdSWE & CSF",
    org: "Deccan AI",
    period: "2026",
    role: "Program lead",
    stage: "Pilot",
    summary:
      "Led the starting phase of a multi-service production-task programme and a multi-step software-engineering pilot: guidelines, master sheet, task repository, annotator kit and the first trained annotators.",
    tags: ["Zero to one", "Guidelines", "Annotator kit", "Pilot design", "Capacity planning"],
    problem:
      "A new task format starts as a research idea. Before anyone can produce tasks at scale, someone has to pin the format down, write it up so a freelancer can follow it, and build the scaffolding a team works inside.",
    myRole: [
      "Wrote the annotator guidelines for both programmes.",
      "Set up the master sheet, task repository and annotator kit for ProdSWE.",
      "Worked with ML leads to pin down the task format against the white paper.",
      "Started a 10-sample pilot for CSF and trained the first annotators.",
    ],
    approach: [
      {
        title: "Small pilot, then scale",
        body:
          "A 10-sample pilot tests the guidelines and the format before the pool grows. Problems found at ten tasks are cheap; at a hundred they are not.",
      },
      {
        title: "Ship a kit, not just a document",
        body:
          "Annotators got a kit with the tools, set-up steps and links they need, alongside the guidelines and master sheet, so a new contributor could start the same way every time.",
      },
      {
        title: "Plan capacity across programmes",
        body:
          "With one programme in delivery and another starting, I planned how to split the annotator pool between them as the new one scales.",
      },
    ],
    tradeoffs: [
      {
        title: "Speed of start vs. format stability",
        body:
          "Training annotators before the format is final risks re-training. Pinning the format with ML leads first, then training a few people, kept that risk small.",
      },
    ],
    outcomes: [
      "Guidelines, master sheet, task repository and annotator kit in place for ProdSWE.",
      "First annotators trained; CSF pilot underway.",
    ],
  },
  {
    slug: "grading-agents",
    index: "04",
    title: "Grading agents: the hands-on evaluation work underneath",
    kicker: "SuperQC & CUA data",
    org: "Deccan AI · Turing",
    period: "2025 – 2026",
    role: "Evaluator → SuperQC",
    stage: "Hands-on",
    summary:
      "Before running programmes I did the work: designing SWE-bench and Terminal-bench style tasks, grading coding-agent and computer-use trajectories against rubrics, and giving final sign-off as SuperQC.",
    tags: ["Trajectory grading", "Rubrics", "Computer-use agents", "RLHF / SFT", "SuperQC"],
    problem:
      "An agent can reach the right answer for the wrong reasons, or do every step right and still not finish. Evaluation data is only useful if the grader can tell those apart, consistently, across thousands of examples.",
    myRole: [
      "Designed and reviewed benchmark tasks modelled on SWE-bench and Terminal-bench.",
      "Graded model trajectories on reasoning, execution correctness, tool use and task completion.",
      "Created computer-use agent training data and scored CUA trajectories for action accuracy and process quality.",
      "As SuperQC, gave final sign-off on dataset quality and annotation consistency.",
    ],
    approach: [
      {
        title: "Reproduce before you judge",
        body:
          "Failed runs were reproduced to pin down the cause: a hallucination, a logic error, an edge case or a broken tool call. A grade without a cause doesn't help the model team.",
      },
      {
        title: "Record work as reproducible steps",
        body:
          "For computer-use data, workflows across applications were recorded as granular steps that another person, or an agent, could replay exactly.",
      },
      {
        title: "Write down the patterns",
        body:
          "Recurring model failure patterns were documented and taught back to the team in knowledge-transfer sessions, so the same miss wasn't graded differently twice.",
      },
    ],
    tradeoffs: [
      {
        title: "Granularity vs. grader speed",
        body:
          "Finer rubrics make grades more consistent but slower to give. The answer was to keep the rubric fine and invest in examples and shared failure patterns so graders got faster.",
      },
    ],
    outcomes: [
      "Promoted to Peer Reviewer at Turing and to SuperQC at Deccan AI.",
      "Built SFT micro-datasets for coding models aimed at better instruction following.",
      "Reviewed RLHF and SFT outputs for reasoning and code quality on projects for major model labs.",
    ],
  },
];

export type Experiment = {
  title: string;
  year: string;
  kind: string;
  body: string;
  stack: string[];
  links?: { label: string; href: string }[];
};

export const experiments: Experiment[] = [
  {
    title: "TalentSignal",
    year: "2026",
    kind: "Agent prototype",
    body:
      "A recruiting agent: paste a job description, it parses requirements, scores candidates with an explainable match score, simulates outreach to gauge interest, and returns a ranked shortlist with a recommendation.",
    stack: ["Python", "Streamlit", "LLM APIs"],
    links: [
      { label: "Repository", href: "https://github.com/ShrutiVNair/TalentSignal-Talent-Scouting-Engagement-Agent" },
    ],
  },
  {
    title: "An agent that applies for jobs, and knows when to stop",
    year: "2026",
    kind: "Agent operations",
    body:
      "A Claude-driven job-search workflow run from a written playbook: approved answers, which roles to skip, a tracker it updates for every posting, and hard rules for handing back to a human: no accounts, passwords, CAPTCHAs or payments, ever.",
    stack: ["Claude Code", "Playbooks", "Google Sheets"],
  },
  {
    title: "Evidence-mapped résumé",
    year: "2026",
    kind: "Method",
    body:
      "Every line on my résumé is tied to a dated source in a private evidence table, so any claim can be checked before it is sent. This site follows the same rule: no number here without a source.",
    stack: ["Writing", "Verification"],
  },
  {
    title: "Strava fitness analytics",
    year: "2025",
    kind: "Analysis",
    body:
      "End-to-end analysis of fitness-tracker data: activity, sleep and weight. Cleaned in Python, queried in SQL, presented in Power BI, ending in engagement and retention recommendations.",
    stack: ["Python", "SQL", "Power BI"],
    links: [{ label: "Repository", href: "https://github.com/ShrutiVNair/Strava-Fitness-Analytics" }],
  },
  {
    title: "Operations dashboards",
    year: "2025",
    kind: "BI",
    body:
      "Three Power BI builds on practice datasets: call-centre agent performance with a key-influencers view, food-delivery operations with a four-table model, and housing prices by size and location.",
    stack: ["Power BI", "DAX", "Power Query"],
    links: [
      { label: "Call centre", href: "https://github.com/ShrutiVNair/Call-Center-PowerBI-Dashboard" },
      { label: "Delivery ops", href: "https://github.com/ShrutiVNair/Swiggy-PowerBI-Dashboard" },
      { label: "Housing", href: "https://github.com/ShrutiVNair/Dubai-Housing-Dashboard" },
    ],
  },
];
