import { educations } from "../data/portfolioData";

export default function Education() {
  return (
    <div className="page">
      <section>
        <h2 className="section-title">Academic Background</h2>
        <div className="education-container">
          {educations.map((item) => (
            <div key={item.title} className="edu-card">
              <div className="edu-icon">{item.icon}</div>
              <div className="edu-info">
                <h3>{item.title}</h3>
                <p className="institution">{item.inst}</p>
                <span className="date-tag">{item.range}</span>
                <p className="grade">{item.grade}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
