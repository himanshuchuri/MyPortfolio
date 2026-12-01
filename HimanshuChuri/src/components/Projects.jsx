// src/components/Projects.jsx
const projects = [
  {
    title: "Agentic AI Chatbot for Financial Services",
    tagline: "Plain-English access to commissions and account data.",
    description:
      "Led delivery of an agentic chatbot on Amazon Bedrock used by ~50 business users to pull commissions, splits, overrides, and rep or account IDs, handling 1,000+ requests per hour. A private in-VPC WebSocket service keeps sessions open past API Gateway's 29-second timeout.",
    tech: ["Bedrock Agents", "Knowledge Bases", "RAG", "AWS Lambda", "ECS", "Python"],
  },
  {
    title: "DataGaze",
    tagline: "Plain-English questions to SQL, with an MCP server.",
    description:
      "Engineered with a 4-person team as a plug-and-play AWS Marketplace assistant for PostgreSQL and Oracle, reaching 90%+ answer accuracy in live demos on 3 prospects' databases. I developed its MCP server, secured with read-only database access and PII guardrails.",
    tech: ["Amazon Bedrock", "MCP", "Text-to-SQL", "PostgreSQL", "Oracle"],
  },
  {
    title: "Real-Time Financial Data Pipeline",
    tagline: "20M+ records processed daily.",
    description:
      "Built and owned a Python AWS Lambda pipeline with 99.9% data consistency, replacing a 24-hour queue-based process across 4 upstream systems with real-time ingestion in under 10 minutes.",
    tech: ["Python", "AWS Lambda", "Real-Time Ingestion"],
  },
  {
    title: "Corporate Insight Engine",
    tagline: "Independent project, in progress: semantic search over SEC 10-K filings.",
    description:
      "Building a FastAPI backend with an automated pipeline that pulls 10-K filings for multiple tickers from SEC EDGAR using up to 8 parallel workers, then indexes the PDFs into Pinecone with ticker and year metadata for filtered semantic search.",
    tech: ["Python", "FastAPI", "Pinecone", "AWS S3", "SEC API"],
  },
  {
    title: "University KPI Reporting",
    tagline: "Interactive Tableau reports and donor analysis.",
    description:
      "Created Tableau reports tracking 20+ KPIs for 100+ stakeholders, and ran regression analysis on 50,000+ donor records, with findings fed into changes credited with a 10% revenue increase.",
    tech: ["Tableau", "Regression Analysis"],
  },
  {
    title: "Blockchain-Based Academic Evaluation",
    tagline: "Graph algorithms & smart contract gas analysis.",
    description:
      "Implemented blockchain-based graph algorithms to analyze student solution patterns and automated gas calculation for smart contract evaluation, improving grading efficiency by 22%.",
    tech: ["Python", "Blockchain Algorithms", "Graph Data Models"],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="section section-alt">
      <div className="section-header">
        <p className="section-kicker">Projects</p>
        <h2>Selected projects</h2>
        <p className="section-lead">
          A snapshot of systems and solutions I&apos;ve built across cloud,
          data, and AI/ML.
        </p>
      </div>

      <div className="project-grid">
        {projects.map((project) => (
          <article key={project.title} className="project-card">
            <h3 className="project-title">{project.title}</h3>
            <p className="project-tagline">{project.tagline}</p>
            <p className="project-description">{project.description}</p>
            <div className="project-meta">
              <div className="project-tech">
                {project.tech.map((t) => (
                  <span key={t} className="pill">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
