// Source: LinkedIn profile (linkedin.com/in/fares-k), December 2026.

export type Role = {
  company: string;
  role: string;
  team?: string;
  kind: string;
  location: string;
  start: string;
  end: string;
  stack: string[];
  highlights: string[];
  note?: string;
  /** Path under public/, e.g. "/logos/axa.svg". Omit to show the initial. */
  logo?: string;
};

export const experience: Role[] = [
  {
    company: "AXA Group Operations",
    logo: "/logos/axa.svg",
    role: "Senior AI Platform Engineer",
    team: "Group Data & AI (formerly GETD)",
    kind: "Full-time",
    location: "Lausanne, CH and Paris, FR",
    start: "Oct 2023",
    end: "Dec 2026",
    stack: ["Python", "LLMs", "Node.js", "TypeScript", "Docker", "Kubernetes", "Azure", "AWS", "PostgreSQL", "ArgoCD", "Langfuse"],
    highlights: [
      "Built a multi-tenant AI execution platform from scratch, cutting time-to-launch for new AI use cases from weeks to days. It runs hundreds of jobs a month (10–15 concurrent at peak) and is piloted by 5 AXA operating companies.",
      "Designed the workflow orchestration engine, which turns declarative use cases into executable DAGs and provisions Kubernetes workloads programmatically, plus a multi-layer configuration model that lets entities reuse workflows without rebuilding pipelines.",
      "Built the self-service UI and APIs, cutting the engineering effort to configure and launch workflows by more than half and letting product owners create use cases, upload documents and run workloads themselves within minutes.",
      "Migrated graph workloads from an embedded graph database to serverless AWS Neptune, increasing peak concurrent workflow capacity tenfold.",
      "Contributed to a knowledge-graph pipeline that turns 80–100 page insurance policies into a source of truth for agentic applications (10⁴+ nodes, up to 10⁵ relationships), including harmonization and error correction, targeted context selection that cuts LLM costs while preserving quality, and shared tooling for prompts, LLM clients, S3 and the graph layer.",
      "Configured Langfuse for end-to-end LLM tracing and FinOps, giving service-by-service cost visibility to find and reduce cost drivers.",
    ],
  },
  {
    company: "AXA Group Operations",
    logo: "/logos/axa.svg",
    role: "Software Data Engineer",
    team: "Group Security, Global Graduate Program",
    kind: "Permanent",
    location: "Paris, FR",
    start: "Oct 2022",
    end: "Oct 2023",
    stack: ["Python", "Azure Data Explorer", "Microsoft Sentinel", "KQL", "Azure Functions", "C#"],
    highlights: [
      "Led the design and implementation of the SOC's first internal data-quality tool, reducing data anomalies and improving decision-making accuracy.",
      "Engineered four metrics that automate data-quality assessment, reducing log analysis and use-case debugging.",
      "Extended the tool to monitor the status of 500+ Microsoft Sentinel use cases across instances and entities.",
      "Guided a team of 3 in developing and rolling out the tool, across entities.",
    ],
  },
  {
    company: "AXA Group Operations",
    logo: "/logos/axa.svg",
    role: "DevOps / Backend Software Engineer",
    team: "Group Emerging Tech & Data, Global Graduate Program",
    kind: "Permanent",
    location: "Paris, FR",
    start: "Sep 2021",
    end: "Oct 2022",
    stack: ["Node.js", "TypeScript", "Python", "AWS", "Jest", "Docker", "Kubernetes"],
    highlights: [
      "Designed event-driven backend services deployed on serverless (AWS Lambda) and Kubernetes (OpenShift).",
      "Maintained the multi-stage, multi-environment, security-compliant pipeline, with infrastructure as code in CDK, CloudFormation and Helm.",
      "Started an external documentation portal on VuePress to make integration and onboarding easier, and shipped it as a Docker image and an ArgoCD app.",
      "Worked on three products: Uber VIC insurance-as-a-service, the Data & Tech Marketplace, and Computable Contracts (with Stanford Law School's Insurance Initiative).",
    ],
  },
  {
    company: "Devoteam",
    logo: "/logos/devoteam.jpg",
    role: "ServiceNow ITOM Consultant / Developer",
    kind: "Apprenticeship",
    location: "Levallois-Perret, FR",
    start: "Sep 2018",
    end: "Sep 2021",
    stack: ["Java", "JavaScript", "ServiceNow", "Linux", "Windows Server"],
    highlights: [
      "Co-designed an AWS-hosted demo infrastructure showing the value of ServiceNow ITOM modules in pre-sales workshops.",
      "Discovered 36,000+ servers and applications and mapped production application services, giving clients visibility over their infrastructure.",
      "Integrated customers' external tools through custom libraries and APIs, and configured a central dashboard for Ops teams.",
      "Built new features on top of existing ones for a sustainable long-term solution.",
    ],
  },
  {
    company: "Coty",
    logo: "/logos/coty.svg",
    role: "IT Technician",
    kind: "Internship",
    location: "Paris, FR",
    start: "May 2017",
    end: "Jul 2017",
    stack: [],
    highlights: [
      "IT support following ITIL incident management: fixing issues, configuring laptops, phones and switches, and keeping documentation up to date.",
    ],
  },
];

export const education = [
  {
    school: "EFREI Paris",
    logo: "/logos/efrei.svg",
    degree: "MEng, Computer Software Engineering (apprenticeship with Devoteam)",
    start: "2018",
    end: "2021",
  },
  {
    school: "Polytech Paris-Saclay",
    logo: "/logos/polytech.svg",
    degree: "Associate's degree, General Engineering",
    start: "2016",
    end: "2018",
  },
];
