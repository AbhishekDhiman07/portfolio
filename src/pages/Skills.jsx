import { tSkills, sSkills } from "../data/portfolioData";

export default function Skills() {
  return (
    <div className="page">
      <section>
        <h2 className="section-title">Skills &amp; Expertise</h2>
        <div className="skills-wrapper">
          <div className="skill-category">
            <h3>Technical Arsenal</h3>
            <div className="skill-tags">
              {tSkills.map((s) => (
                <span key={s}>{s}</span>
              ))}
            </div>
          </div>
          <div className="skill-category">
            <h3>Soft Skills</h3>
            <div className="skill-tags soft">
              {sSkills.map((s) => (
                <span key={s}>{s}</span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
