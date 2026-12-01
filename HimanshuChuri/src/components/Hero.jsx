// src/components/Hero.jsx

// one icon set: same grid, stroke width and color
const steps = [
  {
    type: "data",
    title: "Data",
    detail: "Financial records and databases",
    icon: (
      <>
        {/* sides, then three layers that light up one after another */}
        <path d="M5 5.5v13M19 5.5v13" />
        <ellipse className="anim-layer" cx="12" cy="5.5" rx="7" ry="2.8" />
        <path className="anim-layer anim-layer-2" d="M5 12c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8" />
        <path className="anim-layer anim-layer-3" d="M5 18.5c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8" />
      </>
    ),
  },
  {
    type: "pipeline",
    title: "Pipeline",
    detail: "Real-time ingestion with Python and AWS Lambda",
    icon: (
      <>
        <rect x="3" y="4" width="6" height="6" rx="1.5" />
        <rect x="15" y="14" width="6" height="6" rx="1.5" />
        {/* faint track with a bright pulse moving along it */}
        <path className="anim-track" d="M9 7h4a2 2 0 0 1 2 2v5" />
        <path className="anim-pulse" pathLength="100" d="M9 7h4a2 2 0 0 1 2 2v5" />
      </>
    ),
  },
  {
    type: "agent",
    title: "AI agent",
    detail: "Plain-English answers with Amazon Bedrock",
    icon: (
      <>
        <path d="M5 5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-8l-5 4v-4H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z" />
        <path className="anim-typing" d="M8 11h.01" />
        <path className="anim-typing" d="M12 11h.01" />
        <path className="anim-typing" d="M16 11h.01" />
      </>
    ),
  },
];

export default function Hero() {
  return (
    <section id="top" className="section hero">
      <div className="hero-left">
        <p className="hero-kicker">Software AI Engineer · Generative AI · AWS</p>
        <h1 className="hero-title">
          Hi, I’m <span>Himanshu Churi.</span>
        </h1>
        <p className="hero-subtitle">
          I build LLM agents and real-time data pipelines on AWS, from first
          requirements through production.
        </p>

        <div className="hero-cta">
          <a href="#projects" className="btn primary">View Projects</a>
          <a
            href="https://github.com/himanshuchuri?tab=repositories"
            className="btn ghost glass"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
        </div>

        <div className="hero-links">
          <a href="#about">About me</a>
          <a
            href="https://www.linkedin.com/in/himanshu-churi"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
          <a
            href="https://public.tableau.com/app/profile/himanshu.churi"
            target="_blank"
            rel="noreferrer"
          >
            Tableau
          </a>
        </div>
      </div>

      <div className="hero-right">
        <ul className="flow" aria-label="Areas I work in">
          {steps.map((step) => (
            <li key={step.title} className={`flow-step flow-${step.type}`}>
              <span className="flow-icon">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  {step.icon}
                </svg>
              </span>
              <span>
                <span className="flow-title">{step.title}</span>
                <span className="flow-detail">{step.detail}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
