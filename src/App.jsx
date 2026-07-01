import "./App.css";

export default function App() {
  return (
    <>
      <nav className="navbar">
        <h2>Mithun G Y</h2>

        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#education">Education</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section className="hero">

        <img
          src={`${import.meta.env.BASE_URL}profile.jpg`}
          alt="Mithun G Y"
          className="profile"
        />

        <h1>Java Full Stack Developer</h1>

        <p>
          MCA Graduate | Java | Spring Boot | React | SQL | Git | AI
        </p>

        <div className="buttons">
          <a
            href="https://github.com/mithugy21"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/mithun-gy-477a07379"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>

          <a href={`${import.meta.env.BASE_URL}Mithun_GY_Resume.pdf`} download>
            Resume
          </a>
        </div>
      </section>

      <section id="about">

        <h2>About Me</h2>

        <div className="card">
          <p>
            Enthusiastic MCA graduate passionate about building scalable Java
            Full Stack applications using Spring Boot, React, SQL and modern AI
            technologies. I enjoy solving real-world problems and continuously
            learning new technologies.
          </p>
        </div>

      </section>

      <section id="skills">

        <h2>Skills</h2>

        <div className="skills">
          <span>Java</span>
          <span>Spring Boot</span>
          <span>React</span>
          <span>SQL</span>
          <span>Git</span>
          <span>GitHub</span>
          <span>HTML</span>
          <span>CSS</span>
          <span>JavaScript</span>
          <span>Python</span>
        </div>

      </section>

      <section id="projects">

        <h2>Projects</h2>

        <div className="card">
          <h3>Emergency Response Management System</h3>
          <p>
            AI-powered healthcare emergency management system providing instant
            medical assistance through an intelligent chatbot.
          </p>
        </div>

        <div className="card">
          <h3>AI Healthcare Chatbot</h3>
          <p>
            Smart chatbot built using AI technologies to assist patients,
            answer healthcare questions and provide emergency guidance.
          </p>
        </div>

        <div className="card">
          <h3>Hospital Management System</h3>
          <p>
            Complete hospital management application for patient records,
            appointments, doctor management and billing.
          </p>
        </div>

      </section>

      <section id="education">

        <h2>Education</h2>

        <div className="card">
          <h3>Master of Computer Applications (MCA)</h3>
          <p>
            Visvesvaraya Technological University (VTU)
          </p>
        </div>

        <div className="card">
          <h3>Bachelor of Computer Applications (BCA)</h3>
          <p>
            Computer Applications
          </p>
        </div>

      </section>

      <section id="contact">

        <h2>Contact</h2>

        <div className="card">

          <p><b>Email:</b> mithungy21@gmail.com</p>

          <p><b>Phone:</b> +91 6362052658</p>

          <p>
            <b>LinkedIn:</b><br />
            <a
              href="https://www.linkedin.com/in/mithun-gy-477a07379"
              target="_blank"
              rel="noreferrer"
            >
              linkedin.com/in/mithun-gy-477a07379
            </a>
          </p>

          <p>
            <b>GitHub:</b><br />
            <a
              href="https://github.com/mithugy21"
              target="_blank"
              rel="noreferrer"
            >
              github.com/mithugy21
            </a>
          </p>

        </div>

      </section>

    </>
  );
}