// src/components/Projects.jsx
const projects = [
  {
    title: "Agentic AI Chatbot for Financial Services",
    tagline: "Plain-English access to commissions and account data.",
    description:
      "An agentic chatbot on Amazon Bedrock that answers commission and account questions for ~50 business users, handling 1,000+ requests per hour.",
    tech: ["Bedrock Agents", "Knowledge Bases", "RAG", "AWS Lambda", "ECS", "Python"],
  },
  {
    title: "DataGaze",
    tagline: "Plain-English questions to SQL, with an MCP server.",
    description:
      "A plug-and-play assistant for PostgreSQL and Oracle with 90%+ answer accuracy in live demos. Built with a 4-person team; I developed its MCP server.",
    tech: ["Amazon Bedrock", "MCP", "Text-to-SQL", "PostgreSQL", "Oracle"],
  },
  {
    title: "Real-Time Financial Data Pipeline",
    tagline: "20M+ records processed daily.",
    description:
      "Replaced a 24-hour queue-based process with ingestion in under 10 minutes, at 99.9% data consistency.",
    tech: ["Python", "AWS Lambda", "Real-Time Ingestion"],
  },
  {
    title: "Corporate Insight Engine",
    tagline: "Collaboration, in progress: semantic search over SEC 10-K filings.",
    description:
      "Co-building a FastAPI backend that collects 10-K filings from SEC EDGAR and indexes them in Pinecone for filtered search.",
    link: "https://github.com/Shardul-Khandekar/ai-engineer-blueprint/tree/main/10k-fillings",
    linkLabel: "View shared repository on GitHub",
    tech: ["Python", "FastAPI", "Pinecone", "AWS S3", "SEC API"],
  },
  {
    title: "Twitter Community Analysis",
    tagline: "Clustering, topics and sentiment across three communities.",
    description:
      "Used K-means to cluster tweets from technology, economy and politics communities, then compared them with sentiment and emotion analysis and LDA topic modeling. Sentiment was mostly positive in technology and leaned negative in the mixed economy and politics results.",
    link: "https://github.com/himanshuchuri/Twitter_Cluster_Analysis",
    linkLabel: "View repository on GitHub",
    tech: ["Python", "Jupyter", "K-Means", "LDA", "VADER", "NRC Lexicon"],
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
            {project.link && (
              <a
                className="project-link"
                href={project.link}
                target="_blank"
                rel="noreferrer"
              >
                {project.linkLabel} ↗
              </a>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
