import { ArrowRight, Mail, User } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Hero() {
  const scrollToSection = (selector) => {
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="home" className="hero">
      <div className="container hero-grid">
        <div>
          <span className="hero-badge">{personalInfo.title}</span>
          <p className="hero-greeting">{personalInfo.greeting}</p>
          <h1 className="hero-title">{personalInfo.headline}</h1>
          <p className="hero-description">{personalInfo.heroDescription}</p>

          <div className="hero-actions">
            <a
              href="#projects"
              className="btn btn-primary"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#projects');
              }}
            >
              View My Projects
              <ArrowRight size={18} />
            </a>
            <a
              href="#contact"
              className="btn btn-secondary"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#contact');
              }}
            >
              <Mail size={18} />
              Contact Me
            </a>
          </div>
        </div>

        <div className="hero-photo-wrap">
          <div className="hero-photo-card">
            {personalInfo.profileImage ? (
              <img
                src={personalInfo.profileImage}
                alt={`${personalInfo.name} profile`}
                className="hero-photo-img"
              />
            ) : (
              <div className="hero-photo-placeholder">
                <div className="hero-avatar-ring" aria-hidden="true">
                  <User size={42} strokeWidth={1.6} />
                </div>
                <p className="hero-placeholder-title">Profile Photo Placeholder</p>
                <p className="hero-placeholder-note">
                  Add your portrait in <code>public/images/</code> and set{' '}
                  <code>profileImage</code> in <code>src/data/portfolioData.js</code>.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
