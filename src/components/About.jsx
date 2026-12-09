import { GraduationCap, Sparkles, Target } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Introduction</span>
          <h2 className="section-title">About Me</h2>
        </div>

        <div className="about-grid">
          <div className="card about-text">
            {personalInfo.aboutParagraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <div className="card about-highlights">
            <div className="highlight-item">
              <div className="highlight-icon" aria-hidden="true">
                <GraduationCap size={20} />
              </div>
              <div>
                <h3 className="highlight-title">Education</h3>
                <p className="highlight-desc">
                  B.Tech in Computer Science and Engineering — Third Year at KL University,
                  Vijayawada.
                </p>
              </div>
            </div>

            <div className="highlight-item">
              <div className="highlight-icon" aria-hidden="true">
                <Target size={20} />
              </div>
              <div>
                <h3 className="highlight-title">Career Goal</h3>
                <p className="highlight-desc">{personalInfo.careerGoal}</p>
              </div>
            </div>

            <div className="highlight-item">
              <div className="highlight-icon" aria-hidden="true">
                <Sparkles size={20} />
              </div>
              <div>
                <h3 className="highlight-title">Interests</h3>
                <div className="interests-list">
                  {personalInfo.interests.map((interest) => (
                    <span key={interest} className="tag">
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
