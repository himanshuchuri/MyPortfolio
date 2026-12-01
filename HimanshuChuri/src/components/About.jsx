// src/components/About.jsx
export default function About() {
  return (
    <section id="about" className="section section-alt">
      <div className="section-header">
        <p className="section-kicker">About</p>
        <h2>Who I am</h2>
        <p className="section-lead">
          Software AI Engineer | Agentic &amp; Generative AI | AWS | Python |
          Real-Time Data Pipelines
        </p>
      </div>

      <div className="section-grid">
        <div>
          <p className="section-text">
            I&apos;m a Software AI Engineer with 3+ years in data and software
            engineering, including 2+ years building agentic and generative AI
            systems on AWS. I&apos;ve built LLM agents, RAG systems, MCP
            integrations, and real-time data pipelines for financial services
            clients, and I work directly with client stakeholders from
            requirements through production.
          </p>
          <p className="section-text">
            I hold a Master&apos;s in Computer Science from Syracuse University
            and an AWS Certified Cloud Practitioner certification, and I&apos;m
            working toward the Claude Certified Developer - Foundations
            certification. I enjoy solving high-impact problems and draw
            inspiration from hiking and travel to design simple, focused
            software.
          </p>
        </div>

        <div className="about-spec-grid">
          <div className="about-spec-card">
            <p className="about-spec-label">Primary stack</p>
            <p className="about-spec-value">Python · AWS · Amazon Bedrock · SQL</p>
          </div>
          <div className="about-spec-card">
            <p className="about-spec-label">Domains</p>
            <p className="about-spec-value">Financial services, banking, higher education</p>
          </div>
          <div className="about-spec-card">
            <p className="about-spec-label">Focus areas</p>
            <p className="about-spec-value">LLM agents, RAG, MCP, real-time data pipelines</p>
          </div>
        </div>
      </div>
    </section>
  );
}
