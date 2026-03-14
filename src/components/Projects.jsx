import React from "react";

function Projects() {
  return (
    <section id="projects" className="section">
      <h2 className="section-title">Personal Projects</h2>

      <div className="projects-grid">

        <div className="project-card">
          <h3>Spring Boot JWT Authentication API</h3>
          <p>Stateless authentication using Spring Boot 3 & Spring Security 6 with custom JWT filter.</p>
          <a href="https://github.com/elurishruthi/spring-boot-jwt-auth" target="_blank">View on GitHub →</a>
        </div>

        <div className="project-card">
          <h3>Spring Boot Rate Limiter API</h3>
          <p>Thread-safe Sliding Window rate limiter using ConcurrentHashMap.</p>
          <a href="https://github.com/elurishruthi/spring-boot-rate-limiter" target="_blank">View on GitHub →</a>
        </div>

        <div className="project-card">
          <h3>Spring Boot Expense Tracker API</h3>
          <p>CRUD-based REST API with H2 DB and global exception handling.</p>
          <a href="https://github.com/elurishruthi/spring-boot-expense-tracker" target="_blank">View on GitHub →</a>
        </div>

        <div className="project-card">
          <h3>LRU Cache (O(1) Implementation)</h3>
          <p>Implemented using HashMap + Doubly Linked List for O(1) operations.</p>
          <a href="https://github.com/elurishruthi/lru-cache-java" target="_blank">View on GitHub →</a>
        </div>

      </div>
    </section>
  );
}

export default Projects;