import { experiences } from "../data/portfolioData";

export default function Experience() {
  return (
    <div className="page">
      <section>
        <h2 className="section-title">Professional Journey</h2>
        <div className="timeline">
          {experiences.map((item) => (
            <div key={item.title} className="timeline-item">
              <div className="time-dot" />
              <h3>{item.title}</h3>
              <p className="company">{item.company}</p>
              <span className="date-tag">{item.range}</span>
              <ul className="exp-list">
                {item.lines.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
