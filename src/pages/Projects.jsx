import { projects } from "../data/portfolioData";

export default function Projects() {
  return (
    <div className="page">
      <section>
        <h2 className="section-title">Technical Projects</h2>
        <div className="project-grid">
          {projects.map((proj) => (
            <div key={proj.title} className="project-card">
              <span className="project-tag">{proj.tag}</span>
              <h3>{proj.title}</h3>
              <p>{proj.desc}</p>
              {proj.url && (
                <a
                  href={proj.url}
                  target="_blank"
                  rel="noreferrer"
                  className="btn"
                >
                  View Repo →
                </a>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
