// src/components/Skills.jsx
const skillGroups = [
  {
    label: "Agentic & Generative AI",
    skills: ["Model Context Protocol (FastMCP, Streamable HTTP, stdio)", "Amazon Bedrock (Agents, Knowledge Bases, Flows, Guardrails)", "RAG", "Tool Calling", "Text-to-SQL", "Synthetic Data Generation"],
  },
  {
    label: "Languages",
    skills: ["Python", "SQL", "PowerShell"],
  },
  {
    label: "Databases",
    skills: ["PostgreSQL", "Oracle", "MySQL", "MS SQL Server", "Snowflake", "Pinecone"],
  },
  {
    label: "Cloud & DevOps",
    skills: ["AWS (EC2, ECS, Lambda, S3, RDS, IAM, Secrets Manager, CloudFormation)", "Docker", "GitHub Actions"],
  },
  {
    label: "Frameworks & Libraries",
    skills: ["APIs", "FastAPI", "Pydantic", "Pandas", "NumPy", "Scikit-Learn"],
  },
  {
    label: "Tools",
    skills: ["Git", "Jira", "Tableau", "Claude Code", "GitHub Copilot"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="section-header">
        <p className="section-kicker">Skills</p>
        <h2>What I work with</h2>
        <p className="section-lead">
          Generative AI, cloud, and data engineering, focused on real business impact.
        </p>
      </div>

      <div className="skills-grid">
        {skillGroups.map((group) => (
          <div key={group.label} className="skills-card">
            <h3>{group.label}</h3>
            <ul>
              {group.skills.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
