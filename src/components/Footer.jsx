import { Github, Linkedin } from 'lucide-react';
import { contactInfo, footerInfo } from '../data/portfolioData';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <p className="footer-brand">{footerInfo.name}</p>
          <p className="footer-desc">{footerInfo.description}</p>
        </div>

        <div className="footer-right">
          <div className="footer-socials">
            <a
              href={contactInfo.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-icon-link"
              aria-label="GitHub"
            >
              <Github size={18} />
            </a>
            <a
              href={contactInfo.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-icon-link"
              aria-label="LinkedIn"
            >
              <Linkedin size={18} />
            </a>
          </div>
          <p className="footer-copy">
            &copy; {currentYear} {footerInfo.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
