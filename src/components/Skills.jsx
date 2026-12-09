import { Code2, Globe, Palette, Terminal, Wrench } from 'lucide-react';
import { skillCategories } from '../data/portfolioData';

const categoryIcons = {
  Code2,
  Globe,
  Wrench,
  Palette,
};

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Capabilities</span>
          <h2 className="section-title">My Skills</h2>
          <p className="section-subtitle">
            Core programming languages, web technologies, developer tools, and design principles I
            work with and continue to build upon.
          </p>
        </div>

        <div className="skills-grid">
          {skillCategories.map((category) => {
            const IconComponent = categoryIcons[category.icon] || Terminal;
            return (
              <div key={category.id} className="card">
                <div className="skill-card-header">
                  <div className="highlight-icon" aria-hidden="true">
                    <IconComponent size={20} />
                  </div>
                  <h3 className="skill-card-title">{category.title}</h3>
                </div>

                <div className="skill-pills">
                  {category.skills.map((skill) => (
                    <span key={skill.name} className="skill-pill">
                      <span>{skill.name}</span>
                      {skill.learning && <span className="badge-learning">Learning</span>}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
