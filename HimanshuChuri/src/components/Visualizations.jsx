// src/components/Visualizations.jsx
import TableauEmbed from "./TableauEmbed.jsx";
import useTheme from "../useTheme.js";

const cancerDashboards = {
  light:
    "https://public.tableau.com/views/CancerAnalysis_17113082552350/CancerAnalysis?:showVizHome=no&:embed=true",
  dark: "https://public.tableau.com/views/CancerAnalysisDark/CancerAnalysis?:showVizHome=no&:embed=true",
};

export default function Visualizations() {
  const theme = useTheme();

  return (
    <section id="visualizations" className="section section-alt">
      <div className="section-header">
        <p className="section-kicker">Data Visualizations</p>
        <h2>Tableau dashboards</h2>
        <p className="section-lead">
          A selection of Tableau projects published on{" "}
          <a
            href="https://public.tableau.com/app/profile/himanshu.churi/vizzes"
            target="_blank"
            rel="noreferrer"
          >
            my Tableau Public profile
          </a>
          , exploring health data through visual storytelling.
        </p>
      </div>

      <div className="tableau-grid">
        {/* 1 — Cancer Analysis */}
        <div className="tableau-card">
          <TableauEmbed
            title="Cancer Analysis"
            src={cancerDashboards[theme]}
          />
          <div className="tableau-summary">
            <h3>Early Age Cancer Onset</h3>
            <p>
              Cancer diagnoses among adults aged 20–40, across types including
              thyroid, breast and melanoma, using the Cancer Incidence in Five
              Continents (CI5) Plus dataset.
            </p>
            <p>
              Read the trend carefully: greater awareness and better screening
              can lead to earlier detection, which may partly explain a rise in
              reported cases. Research into other factors is ongoing.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
