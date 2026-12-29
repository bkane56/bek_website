import { siteLinks } from "@/lib/site-links";

export type ProjectStatus = "live" | "coming-soon" | "case-study" | "private-code";

export type ProjectCard = {
  title: string;
  subtitle?: string;
  description: string;
  problem?: string;
  solution?: string;
  techStack: string[];
  status: ProjectStatus;
  demoUrl?: string;
  githubUrl?: string;
  caseStudyUrl?: string;
};

export const featuredProjects: ProjectCard[] = [
  {
    title: "AI Digital Twin",
    subtitle: "Full-stack portfolio assistant",
    description:
      "Portfolio-grade conversational AI that answers as Brian's professional digital twin. Next.js frontend, typed FastAPI backend, AWS Bedrock (Amazon Nova), session memory (local JSON or S3), Terraform-managed AWS infrastructure, and GitHub Actions deployment with OIDC from a public repo. Demonstrates applied AI orchestration, cloud engineering, and controlled deployment—not a generic chatbot wrapper.",
    techStack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "FastAPI",
      "Python",
      "Pydantic",
      "AWS Bedrock",
      "Amazon Nova",
      "Terraform",
      "GitHub Actions / OIDC",
      "Amazon S3",
      "AWS Lambda",
      "API Gateway",
      "CloudFront",
    ],
    status: "live",
    demoUrl: siteLinks.digitalTwinDemo,
    githubUrl: siteLinks.digitalTwinRepo,
  },
  {
    title: "InvestAI",
    subtitle: "AI-Assisted Paper Trading Platform",
    description:
      "Full-stack paper-trading platform with a React SPA, FastAPI backend, and OpenAI Agents SDK orchestration. Combines deterministic risk rules, market data, portfolio state, and structured AI recommendations. Supports manual, human-approved, and autonomous paper-trading workflows with decision logging, LLM budget controls, InstantDB persistence, and an accessibility-tested UI. Demonstrates responsible AI (manual/assisted/autonomous modes), cost-aware LLM usage, and InstantDB persistence.",
    techStack: [
      "React 19",
      "Redux",
      "React Router",
      "FastAPI",
      "Python",
      "OpenAI Agents SDK",
      "InstantDB",
      "Pydantic",
      "MCP",
      "Vercel / Render",
      "WCAG 2.2",
    ],
    status: "live",
    demoUrl: siteLinks.stockTraderDemo,
    githubUrl: siteLinks.stockTraderRepo,
  },
  {
    title: "The Hallucination Tribunal",
    subtitle: "Multi-Agent AI Verification and Evidence Evaluation",
    description:
      "Multi-agent RAG application that subjects generated answers to adversarial review. A Witness generates grounded responses, a Prosecutor challenges individual claims, and a Judge evaluates the evidence and delivers cited verdicts. Implements independent evidence retrieval, hybrid search, citation authorization, bounded correction, insufficient-evidence handling, and an evaluation dashboard.",
    techStack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Python",
      "FastAPI",
      "Pydantic",
      "ChromaDB",
      "Hybrid retrieval (Vector / BM25 / RRF)",
      "Multi-agent pipeline",
      "OpenAI (optional Ollama)",
      "Vercel / Render",
    ],
    status: "live",
    demoUrl: siteLinks.hallucinationTribunalDemo,
    githubUrl: siteLinks.hallucinationTribunalRepo,
  },
  {
    title: "Insurellm RAG Explorer",
    subtitle: "Interactive insurance knowledge base demo",
    description:
      "Interactive RAG environment built around a fictional insurance company's document corpus. Compare embedding models, explore maximum marginal relevance (MMR) retrieval, visualize vector-store relationships using 2D and 3D t-SNE plots, and ask grounded questions with cited sources. Demonstrates embedding selection and retrieval strategies influence RAG behavior.",
    techStack: [
      "Python",
      "Gradio",
      "ChromaDB",
      "LangChain",
      "Hugging Face Embeddings",
      "OpenAI",
      "MMR retrieval",
      "scikit-learn",
      "Plotly",
      "t-SNE",
    ],
    status: "live",
    demoUrl: siteLinks.insurellmRagExplorerDemo,
    githubUrl: siteLinks.insurellmRagExplorerRepo,
  },
  {
    title: "National Park Trip Planner",
    description:
      "Plan visits to U.S. national parks with an interactive assistant powered by structured park data and LLM-driven suggestions.",
    techStack: ["CrewAI", "Multi Agent", "Python", "Gradio", "Hugging Face Spaces", "LLM"],
    status: "live",
    demoUrl: siteLinks.nationalParkTripPlannerDemo,
    githubUrl: siteLinks.nationalParkTripPlannerRepo,
  },
  {
    title: "MediNotes Pro",
    description:
      "Healthcare-focused AI assistant that turns clinician consultation notes into structured visit summaries, doctor next steps, and patient-friendly email drafts. Inference uses Ollama in a private Docker container on the backend so notes are not sent to third-party LLM APIs, supporting a PHI/PII-conscious demo path (synthetic data only).",
    problem:
      "Clinical documentation is time-consuming; sending real consultation text to public LLM APIs raises PHI/PII exposure concerns.",
    solution:
      "Browser calls a controlled FastAPI backend; the backend routes model work to containerized Ollama over private networking (Render private service in production), not a third-party inference API in the deployed demo path.",
    techStack: [
      "Ollama (private container)",
      "Docker",
      "FastAPI",
      "Python",
      "Next.js",
      "React",
      "TypeScript",
      "Clerk",
      "SSE streaming",
      "Vercel / Render",
    ],
    status: "live",
    demoUrl: siteLinks.consultationAiDemo,
    githubUrl: siteLinks.consultationAiRepo,
  },
];

export function statusLabel(status: ProjectStatus): string {
  switch (status) {
    case "live":
      return "Live";
    case "coming-soon":
      return "Coming Soon";
    case "case-study":
      return "Case Study Pending";
    case "private-code":
      return "Private Code / Write-Up Coming";
    default:
      return status;
  }
}
