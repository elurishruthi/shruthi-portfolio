import React from "react";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>
          Hi, I'm <span className="highlight">Shruthi Eluri</span>
        </h1>

        <p>
          Application Support Analyst specializing in Production Support,
          SQL Investigation, and Enterprise System Support.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="primary-btn">
            View Projects
          </a>

          <a
            href="https://linkedin.com/in/shruthi-eluri/"
            target="_blank"
            rel="noopener noreferrer"
            className="secondary-btn"
          >
            LinkedIn
          </a>

          <a
            href="/Shruthi_Eluri_Resume.pdf"
            download
            className="secondary-btn"
          >
            Download Resume
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;