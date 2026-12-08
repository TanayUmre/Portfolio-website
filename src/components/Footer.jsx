import React from 'react';
import { ArrowUp, Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { personalInfo } from '../data/portfolioData';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container footer-content">
        <div className="footer-left">
          <div className="footer-brand">
            <span className="logo-mark" aria-hidden="true">TU</span>
            <span className="footer-name">{personalInfo.name}</span>
          </div>
          <p className="footer-tagline">
            Full-stack software systems & algorithmic problem solving.
          </p>
        </div>

        <div className="footer-center">
          <p className="footer-copy">
            &copy; {CURRENT_YEAR} {personalInfo.name}. React 19 · Vite · CSS.
          </p>
        </div>

        <div className="footer-right">
          <div className="footer-socials">
            <a
              href={personalInfo.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="footer-social-link"
            >
              <GithubIcon size={17} />
            </a>
            <a
              href={personalInfo.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="footer-social-link"
            >
              <LinkedinIcon size={17} />
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              aria-label="Send email"
              className="footer-social-link"
            >
              <Mail size={17} aria-hidden="true" />
            </a>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="back-to-top-btn"
            aria-label="Scroll back to top"
            title="Back to Top"
          >
            <ArrowUp size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
