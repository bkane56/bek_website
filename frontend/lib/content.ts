import { siteLinks } from "@/lib/site-links";

export const siteMeta = {
  displayName: "Brian E. Kane",
  siteTitle: "Brian E. Kane — Senior Software Engineer",
  shortTitle: "Brian E. Kane",
  description:
    "Senior Full-Stack Engineer specializing in applied AI systems",
  tagline: "Serious about engineering. Not overly serious about myself.",
};

export const hero = {
  headline: "Senior Software Engineer building production-grade web and AI systems.",
  subheadline:
    "11+ years building software with React, Java, backend services, and modern AI systems including RAG, embeddings, machine learning, and agentic workflows.",
};

export const about = {
  paragraphs: [
    "I am a software engineer with over 11 years of experience building reliable applications, APIs, and front-end systems. My core background is React.js for the front-end and Java for the backend/service layer. I have been expanding deeply into applied AI engineering through hands-on projects, professional AI work, and advanced independent study, including machine learning, RAG, embeddings, LLM applications, agentic AI systems, and MCP-based tooling for AI agents.",
    "I take my work seriously: clean architecture, maintainable code, thoughtful UX, and systems that actually solve business problems.",
    "I do not take myself too seriously, which means I enjoy collaboration, humor, and working with people who like building things the right way without turning every meeting into a ceremony.",

  ],
};

export const skillsGroups: { title: string; items: string[] }[] = [
  {
    title: "Frontend",
    items: [
      "React / Next.js",
      "TypeScript / JavaScript",
      "Redux",
      "HTML / CSS",
      "Figma implementation",
      "Accessibility (A11y)",
      "Component architecture",
    ],
  },
  {
    title: "Backend",
    items: [
      "Java / Spring Boot",
      "Python / FastAPI",
      "Node.js",
      "REST APIs",
      "WebFlux / Reactor",
      "Authentication / OAuth2",
      "Microservices",
    ],
  },
  {
    title: "AI Engineering",
    items: [
      "OpenAI Agents SDK",
      "RAG / Embeddings",
      "LangChain / LangGraph",
      "CrewAI / MCP",
      "LLM evaluation",
      "Human-in-the-loop",
      "Prompt / Context engineering",
    ],
  },
  {
    title: "Cloud / DevOps",
    items: [
      "AWS / Bedrock",
      "Docker",
      "Terraform",
      "GitHub Actions / GitLab",
      "Kubernetes / Helm",
      "Vercel / Render",
      "CI/CD",
    ],
  },
  {
    title: "Engineering Practices",
    items: [
      "Automated testing",
      "Code review",
      "Software architecture",
      "Observability",
      "Secure development",
      "AI-assisted development",
      "Mentoring",
    ],
  },
  {
    title: "Databases & Retrieval",
    items: [
      "PostgreSQL / pgvector",
      "SQLAlchemy / Hibernate",
      "MongoDB",
      "DynamoDB",
      "ChromaDB",
      "Pinecone",
      "InstantDB",
    ],
  },
];

export const aiFocus = {
  intro:
    "My AI work focuses on building reliable, practical applications that integrate language models with traditional software engineering. I emphasize grounded responses, transparent decision-making, structured outputs, and measurable system behavior, with careful attention to security, maintainability, and human oversight.",
  bullets: [
    "Multi-agent orchestration",
    "Advanced RAG and embeddings",
    "MCP and tool integration",
    "Prompt and context engineering",
    "LLM evaluation and observability",
    "AI-assisted software development",
    "Model fine-tuning and experimentation",
    "Responsible AI and human oversight",
  ],
};

export const experience = {
  progression: "Intern → Software Analyst → Senior Software Analyst → Software Advisor",
  highlights: [
    "10+ years of enterprise software engineering",
    "Large-scale React and Java/Spring platform modernization",
    "Contributed to 20% faster page loads and 25% fewer errors",
    "Helped increase digital usage by 30–40% and reduce phone orders by 30%",
    "Production RAG integration and Node.js service development",
    "Healthcare software, accessibility, and regulatory compliance",
    "Architecture, technical decision-making, and mentoring 10–15 engineers",
  ],
};

export const twinTeaser = {
  title: "AI Digital Twin",
  body: "Ask about my background, projects, tech stack, and engineering decisions — backed by a deployed full-stack AWS Bedrock application.",
  ctaLabel: "Chat with my AI Digital Twin",
  ctaHref: siteLinks.digitalTwinDemo,
  githubHref: siteLinks.digitalTwinRepo,
};

export const personality = {
  title: "Also, I'm human.",
  caption: "Serious about engineering. Less serious about hats.",
  body: "I build production software, AI systems, and occasionally questionable fashion decisions.",
};

export const contact = {
  intro:
    "Open to senior software engineering, full-stack engineering, AI engineering, and agentic AI application roles.",
};

export const footerNote = `© ${new Date().getFullYear()} Brian E. Kane. All rights reserved.`;
