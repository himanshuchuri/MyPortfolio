// src/components/Experience.jsx
import { useEffect, useRef, useState } from "react";
const experiences = [
  {
    role: "Software AI Engineer",
    company: "TheoremLabs Partners LLC",
    location: "Charlotte, NC",
    period: "May 2024 – Sep 2026",
    bullets: [
      "Led end-to-end delivery of an agentic AI chatbot for Cetera Financial Services (Bedrock Agents, Lambda action groups, Knowledge Bases, RAG) that lets ~50 business users pull commissions, splits, overrides, and rep or account IDs in plain English instead of navigating the app or database, handling 1,000+ requests per hour.",
      "Built and owned a Python AWS Lambda pipeline that processes 20M+ financial records daily with 99.9% data consistency, replacing a 24-hour queue-based process across 4 upstream systems with real-time ingestion in under 10 minutes.",
      "Built a private, in-VPC Python WebSocket service (Docker, ECS, ECR) that keeps chatbot sessions open past API Gateway's 29-second timeout and pushes results back on the same session, meeting Cetera's information security requirements.",
      "Developed the DataGaze MCP server with tools for schema lookup, SQL generation, and query execution, secured with read-only database access and PII guardrails, plus a stdio bridge for Claude Desktop.",
      "Engineered DataGaze with a 4-person team, a plug-and-play AWS Marketplace assistant that turns plain-English questions into PostgreSQL or Oracle SQL using Bedrock; 90%+ answer accuracy in live demos on 3 prospects' databases.",
      "Owned the team's CI/CD, using GitHub Actions and CloudFormation to deploy Lambda, S3, and Bedrock to dev and prod.",
      "Converted 4 modules (~30 pages) of an undocumented legacy desktop app on a 12-person modernization project, using GitHub Copilot to reverse-engineer its logic, with functional parity verified by comparison testing.",
      "Served as the main technical contact for Cetera stakeholders, gathering requirements, running live demos, and shipping iterative releases in an Agile (Scrum) team."
    ],
  },
  {
    role: "Research Intern",
    company: "Syracuse University",
    location: "Syracuse, NY",
    period: "Jul 2023 – Apr 2024",
    bullets: [
      "Created interactive Tableau reports tracking 20+ KPIs, used by 100+ stakeholders across departments.",
      "Ran regression analysis on 50,000+ donor records; findings fed into changes credited with a 10% revenue increase.",
      "Automated recurring data extraction that previously required manual pulls, cutting effort by 25%."
    ],
  },
  {
    role: "Research Assistant",
    company: "Syracuse University",
    location: "Syracuse, NY",
    period: "Jan 2024 – Mar 2024",
    bullets: [
      "Implemented blockchain-based graph algorithms to analyze student solution patterns, improving grading efficiency by 22%.",
      "Automated gas calculation for smart contract evaluation and created Python data models for visualizing solution patterns and optimization opportunities."
    ],
  },
  {
    role: "Market Research Analyst",
    company: "Beats by Dre",
    location: "United States",
    period: "Mar 2024",
    bullets: [
      "Analyzed market data and surveys for premium audio products, creating 3 Tableau dashboards that influenced product positioning.",
      "Conducted user interviews and synthesized qualitative + quantitative data to identify 4 key market opportunities."
    ],
  },
  {
    role: "Graduate Teaching Assistant",
    company: "Syracuse University",
    location: "Syracuse, NY",
    period: "Jan 2023 – May 2023",
    bullets: [
      "Supported 45+ students in Systems and Network Programming (CSE 384) with code reviews, debugging, and weekly office hours.",
      "Created supplemental learning materials that improved project outcomes by 15% compared to the previous semester."
    ],
  },
  {
    role: "Data Scientist",
    company: "Shelubazar Urban Nidhi Ltd.",
    location: "India",
    period: "Jan 2020 – Jul 2021",
    bullets: [
      "Applied NLP to customer feedback to find the main reasons for account closures, contributing to a 23% drop over 6 months.",
      "Implemented a KNN model across 100,000+ customer accounts, improving enrollment rates by 8%.",
      "Analyzed transaction data with SQL to find profitability patterns, leading to a 17% rise in bank revenue and deposits."
    ],
  },
  {
    role: "Data Analyst Intern",
    company: "Eduvance",
    location: "Mumbai, India",
    period: "Jun 2019 – Jul 2019",
    bullets: [
      "Analyzed customer datasets using SQL and Python to reveal 3 patterns in user behavior, contributing to an 8% improvement in retention.",
      "Developed automated data extraction pipelines that reduced weekly reporting time by 65%."
    ],
  },
];

export default function Experience() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollIndex, setScrollIndex] = useState(0);
  const tabListRef = useRef(null);
  const activeExperience = experiences[activeIndex];

  useEffect(() => {
    const list = tabListRef.current;
    if (!list) return;

    const handleScroll = () => {
      const { scrollLeft, scrollWidth, clientWidth } = list;
      const maxScroll = scrollWidth - clientWidth;
      if (maxScroll <= 0) {
        setScrollIndex(0);
        return;
      }
      const progress = scrollLeft / maxScroll;
      const index = Math.round(progress * (experiences.length - 1));
      setScrollIndex(index);
    };

    handleScroll();
    list.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      list.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    setScrollIndex((prev) => (prev !== activeIndex ? activeIndex : prev));
  }, [activeIndex]);

  const handleActivate = (index) => {
    setActiveIndex(index);
    const tab = document.getElementById(`experience-tab-${index}`);
    if (tab) {
      tab.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "center",
      });
    }
  };

  return (
    <section id="experience" className="section">
      <div className="section-header">
        <p className="section-kicker">Experience</p>
        <h2>Where I&apos;ve worked</h2>
        <p className="section-lead">
          From agentic AI for financial services to research and data science, I
          build systems that move data reliably and make it easy to use.
        </p>
      </div>

      <div className="experience-tabs">
        <div
          className="experience-tab-list"
          role="tablist"
          aria-label="Work experience"
          ref={tabListRef}
        >
          {experiences.map((exp, index) => (
            <button
              key={exp.role + exp.company}
              type="button"
              className={`experience-tab ${
                index === activeIndex ? "is-active" : ""
              }`}
              onClick={() => handleActivate(index)}
              role="tab"
              aria-selected={index === activeIndex}
              aria-controls={`experience-panel-${index}`}
              id={`experience-tab-${index}`}
            >
              <span className="experience-tab-role">{exp.role}</span>
              <span className="experience-tab-company">{exp.company}</span>
              <span className="experience-tab-period">{exp.period}</span>
            </button>
          ))}
        </div>

        <div className="experience-pagination" aria-hidden="true">
          {experiences.map((_, index) => (
            <button
              key={`dot-${index}`}
              type="button"
              className={`experience-dot${
                index === scrollIndex ? " is-scroll" : ""
              }${index === activeIndex ? " is-active" : ""}`}
              onClick={() => {
                handleActivate(index);
              }}
            />
          ))}
        </div>

        <div className="experience-tab-panels">
          <article
            className="experience-panel"
            role="tabpanel"
            id={`experience-panel-${activeIndex}`}
            aria-labelledby={`experience-tab-${activeIndex}`}
          >
            <header className="experience-header">
              <h3 className="experience-role">{activeExperience.role}</h3>
              <p className="experience-company">{activeExperience.company}</p>
            </header>
            <p className="experience-meta">
              {activeExperience.location} · {activeExperience.period}
            </p>
            <ul className="experience-points">
              {activeExperience.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
