import "./App.css";

export default function App() {
  return (
    <>
      <nav className="navbar">
        <h2>Mithun G Y</h2>

        <div>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section className="hero">

        <img
          src="/profile.jpg"
          alt="Mithun"
          className="profile"
        />

        <h1>Java Full Stack Developer</h1>

        <p>
          MCA Graduate • Java • Spring Boot • React • SQL • AI
        </p>

        <div className="buttons">
          <a
            href="https://github.com/mithugy21"
            target="_blank"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/mithun-gy-477a07379"
            target="_blank"
          >
            LinkedIn
          </a>

          <a href="/Mithun_GY_Resume.pdf" download>
            Resume
          </a>
        </div>
      </section>

      <section id="about">
        <h2>About Me</h2>

        <p>
          Enthusiastic MCA graduate passionate about building scalable Java Full
          Stack applications using Spring Boot, React, SQL and Artificial
          Intelligence technologies.
        </p>
      </section>

      <section id="skills">
        <h2>Skills</h2>

        <div className="skills">
          <span>Java</span>
          <span>Spring Boot</span>
          <span>React</span>
          <span>SQL</span>
          <span>Python</span>
          <span>JavaScript</span>
          <span>Git</span>
          <span>GitHub</span>
        </div>
      </section>

      <section id="projects">

        <h2>Projects</h2>

        <div className="card">
          <h3>Emergency Response Management System</h3>
          <p>
            AI-powered healthcare chatbot for emergency medical assistance.
          </p>
        </div>

        <div className="card">
          <h3>ConvertX-AI</h3>
          <p>
            AI Lead Conversion SaaS Platform with CRM integration.
          </p>
        </div>

      </section>

      <section id="contact">

        <h2>Contact</h2>

        <p>Email : mithungy21@gmail.com</p>

        <p>Phone : +91 6362052658</p>

      </section>
    </>
  );
}