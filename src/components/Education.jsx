import { Award, GraduationCap } from 'lucide-react';
import { educationList } from '../data/portfolioData';

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Academic Background</span>
          <h2 className="section-title">Education</h2>
        </div>

        <div className="education-timeline">
          {educationList.map((item) => (
            <article key={item.id} className="card education-item">
              <span className="education-dot" aria-hidden="true" />
              <div className="education-top">
                <h3 className="education-degree">{item.degree}</h3>
                <span className="education-date">{item.duration}</span>
              </div>

              <p className="education-school">{item.institution}</p>

              <div className="education-meta">
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                  <GraduationCap size={16} style={{ color: '#60a5fa' }} />
                  {item.status}
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                  <Award size={16} style={{ color: '#a78bfa' }} />
                  {item.cgpa}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
