// ============================================
// FILE: src/App.js
// ============================================

import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [activeSection, setActiveSection] = useState("home");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSent, setIsSent] = useState(false);

  const WHATSAPP_NUMBER = "923363051501"; // CHANGE THIS TO YOUR NUMBER

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const sections = [
            "home",
            "about",
            "education",
            "certifications",
            "skills",
            "projects",
            "experience",
            "contact",
          ];

          const current = sections.find((section) => {
            const element = document.getElementById(section);
            if (element) {
              const rect = element.getBoundingClientRect();
              return rect.top <= 100 && rect.bottom >= 100;
            }
            return false;
          });

          if (current) {
            setActiveSection(current);
          }

          ticking = false;
        });

        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    // Initial check on mount
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleDownloadCV = async () => {
    try {
      const response = await fetch("AsimRaza_CV.pdf");
      if (!response.ok) throw new Error("File not found");

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = url;
      link.download = "AsimRaza_CV.pdf";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error("Download failed:", err);
      alert("Failed to download CV. Please try again.");
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleContactSubmit = () => {
    const { name, email, message } = formData;

    if (!name || !email || !message) {
      alert("Please fill in all fields");
      return;
    }

    // Format the WhatsApp message
    const whatsappMessage = `*New Contact Form Submission*%0A%0A*Name:* ${encodeURIComponent(
      name
    )}%0A*Email:* ${encodeURIComponent(
      email
    )}%0A*Message:* ${encodeURIComponent(message)}`;

    // Open WhatsApp with pre-filled message
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMessage}`;
    window.open(whatsappUrl, "_blank");

    // Show success state
    setIsSent(true);

    // Reset form after 3 seconds
    setTimeout(() => {
      setFormData({ name: "", email: "", message: "" });
      setIsSent(false);
    }, 3000);
  };

  return (
    <div className="app">
      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="logo">ASIM RAZA</div>
          <ul className="nav-links">
            {[
              "Home",
              "About",
              "Education",
              "Certifications",
              "Skills",
              "Projects",
              "Experience",
              "Contact",
            ].map((item) => (
              <li key={item}>
                <a
                  href={`#${item.toLowerCase()}`}
                  className={
                    activeSection === item.toLowerCase() ? "active" : ""
                  }
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.toLowerCase());
                  }}
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="container">
          <h1 className="hero-title">ASIM RAZA</h1>
          <h2 className="hero-subtitle">Senior Full Stack Developer</h2>
          <p className="hero-description">
            Crafting scalable web applications with modern technologies and best
            practices
          </p>
          <div className="btn-group">
            <button className="btn btn-primary" onClick={handleDownloadCV}>
              📥 Download CV
            </button>
            <button
              className="btn btn-secondary"
              onClick={() => scrollToSection("contact")}
            >
              Contact Me
            </button>
          </div>
          <div className="social-links">
            <a
              href="https://github.com/AsimRaza141"
              target="_blank"
              rel="noopener noreferrer"
            >
              🔗 GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/asim-raza-413403219/"
              target="_blank"
              rel="noopener noreferrer"
            >
              💼 LinkedIn
            </a>
            <a href="mailto:asim.raza9878@gmail.com">📧 Email</a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section">
        <div className="container">
          <h2 className="section-title">Professional Summary</h2>
          <div
            className="card"
            style={{
              boxShadow:
                "0 8px 16px rgba(0, 0, 0, 0.4), inset 0 0 30px rgba(200, 162, 200, 0.3)",
              border: "2px solid rgba(0, 0, 0, 0.3)",
              background:
                "linear-gradient(135deg, rgba(255, 255, 255, 0.9), rgba(200, 162, 200, 0.4))",
              padding: "20px",
              borderRadius: "8px",
            }}
          >
            <ul className="arrow-bullets">
              <li>
                Dedicated software engineer with strong expertise in web
                application development
              </li>
              <li>Specialized in MVC architecture and the .NET framework</li>
              <li>
                Experienced in designing, building, and maintaining scalable and
                high-performance applications
              </li>
              <li>
                Skilled in enhancing user interfaces and optimizing overall
                application performance
              </li>
              <li>
                Proficient in integrating frontend components with backend logic
              </li>
              <li>
                Strong experience in data management and database operations
                using SQL Server
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="section section-white">
        <div className="container">
          <h2 className="section-title">Education</h2>
          <div className="card-grid">
            <div
              className="card"
              style={{
                boxShadow:
                  "0 8px 16px rgba(0, 0, 0, 0.4), inset 0 0 30px rgba(200, 162, 200, 0.3)",
                border: "2px solid rgba(0, 0, 0, 0.3)",
                background:
                  "linear-gradient(135deg, rgba(255, 255, 255, 0.9), rgba(200, 162, 200, 0.4))",
                padding: "20px",
                borderRadius: "8px",
                color: "#000000",
              }}
            >
              <h3 style={{ color: "#000000" }}>
                Master of Science in Computer Science
              </h3>
              <p className="subtitle" style={{ color: "#000000" }}>
                University of Central Punjab | 2023 - 2025
              </p>
              <p style={{ color: "#000000" }}>
                CGPA: 3.03/4.0 | Thesis: A Comprehensive Study of Multimodal
                Medical Image Fusion
              </p>
              <p
                style={{
                  color: "#000000",
                  marginTop: "15px",
                  fontWeight: "bold",
                }}
              >
                Key Courses:
              </p>
              <ul
                className="arrow-bullets"
                style={{ color: "#000000", marginLeft: "20px" }}
              >
                <li>Advance Theory of Computation</li>
                <li>Advance Analysis of Algorithm</li>
                <li>Computational Intelligence</li>
                <li>Research Methodology</li>
                <li>Advance Computer Architecture</li>
                <li>Advance Operating System</li>
                <li>Big Data Analytics</li>
                <li>Research Thesis</li>
              </ul>
            </div>

            <div
              className="card"
              style={{
                boxShadow:
                  "0 8px 16px rgba(0, 0, 0, 0.4), inset 0 0 30px rgba(200, 162, 200, 0.3)",
                border: "2px solid rgba(0, 0, 0, 0.3)",
                background:
                  "linear-gradient(135deg, rgba(255, 255, 255, 0.9), rgba(200, 162, 200, 0.4))",
                padding: "20px",
                borderRadius: "8px",
                color: "#000000",
              }}
            >
              <h3 style={{ color: "#000000" }}>
                Bachelor of Business and Information Technology
              </h3>
              <p className="subtitle" style={{ color: "#000000" }}>
                University of the Punjab | 2018 - 2022
              </p>
              <p style={{ color: "#000000" }}>
                CGPA: 3.25/4.0 | Specialization in Information Technology |
                Graduated with Honors
              </p>
              <p
                style={{
                  color: "#000000",
                  marginTop: "15px",
                  fontWeight: "bold",
                }}
              >
                Key Courses:
              </p>
              <ul
                className="arrow-bullets"
                style={{ color: "#000000", marginLeft: "20px" }}
              >
                <li>Programming Fundamentals</li>
                <li>Relational Database Management System</li>
                <li>Analysis of Algorithm</li>
                <li>Software Quality Assurance</li>
                <li>Object Oriented Programming</li>
                <li>Data Structures and Algorithms</li>
                <li>Operating System</li>
                <li>Internet Programming</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="section section-white">
        <div className="container">
          <h2 className="section-title">Technical Skills</h2>
          <div className="skills-grid">
            {[
              {
                category: "Frontend",
                bullet: "⚛️",
                skills: [
                  "React.js",
                  "HTML5, CSS3 (Responsive Design)",
                  "JavaScript (ES6+)",
                  "Razor Views (ASP.NET MVC)",
                  "Bootstrap (UI Components & Layouts)",
                  "Cross-Browser Compatibility",
                  "UI/UX Optimization",
                  "Client-Side Validation",
                  "AJAX & Fetch API",
                  "Component-Based Architecture",
                ],
              },
              {
                category: "Backend",
                bullet: "⚙️",
                skills: [
                  "C# Programming",
                  ".NET Core & .NET Framework",
                  "ASP.NET MVC Architecture",
                  "Entity Framework (Code First & Database First)",
                  "CRUD Operations Implementation",
                  "Web API Development (RESTful Services)",
                  "Authentication & Authorization (ASP.NET Identity)",
                  "Server-Side Validation",
                  "Performance Optimization",
                  "Error Handling & Logging",
                ],
              },
              {
                category: "Databases",
                bullet: "🗄️",
                skills: [
                  "Microsoft SQL Server",
                  "Database Design and Normalization",
                  "SQL Queries",
                  "Query Optimization",
                  "Data Integrity & Constraints",
                  "Entity Framework ORM",
                  "Data Modeling",
                ],
              },
              {
                category: "Tools",
                bullet: "🔧",
                skills: [
                  "Git & GitHub",
                  "VS Code",
                  "Visual Studio Community",
                  "MS Office Suite",
                  "Browser DevTools",
                  "Windows Environment",
                ],
              },
              {
                category: "Methodologies",
                bullet: "📋",
                skills: [
                  "Agile Methodologies",
                  "MVC Design Pattern",
                  "Object-Oriented Programming (OOP)",
                  "Software Development Life Cycle (SDLC)",
                  "Code Refactoring",
                  "Debugging & Troubleshooting",
                  "Software Quality Assurance",
                ],
              },
            ].map((skillGroup, idx) => (
              <div
                className="card skill-category"
                key={idx}
                style={{
                  boxShadow:
                    "0 8px 16px rgba(0, 0, 0, 0.4), inset 0 0 30px rgba(200, 162, 200, 0.3)",
                  border: "2px solid rgba(0, 0, 0, 0.3)",
                  background:
                    "linear-gradient(135deg, rgba(255, 255, 255, 0.9), rgba(200, 162, 200, 0.4))",
                  padding: "20px",
                  borderRadius: "8px",
                  color: "#000000",
                }}
              >
                <h3 style={{ color: "#000000" }}>{skillGroup.category}</h3>
                <ul className="skill-list">
                  {skillGroup.skills.map((skill, i) => (
                    <li key={i} data-bullet={skillGroup.bullet}>
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="section">
        <div className="container">
          <h2 className="section-title">Featured Projects</h2>
          {[
            {
              title: "IT Help Desk",
              description:
                "Swift, reliable IT support – resolving issues fast so you can focus on what matters",
              tech: [
                ".NET Core 9",
                "MVC Architecture",
                "SQL Server",
                "Razor Views (MVC)",
              ],
              github: "https://github.com/AsimRaza141/ITHelpDesk",
            },
            {
              title: "PINA",
              description:
                "The International Institute for Strategic Studies is a world-leading authority on global security, political risk, and military conflict",
              tech: [
                "React.js",
                "Class-Based Components",
                "HTML",
                "CSS",
                "JavaScript",
              ],
              github: "https://github.com/AsimRaza141/PINA",
            },
            {
              title: "MAS Engineering Solutions",
              description:
                "MAS Engineering Solutions is a combination of precision, innovation, and expertise to deliver cutting-edge engineering solutions",
              tech: ["HTML5", "CSS", "Javascript", "Bootstrap"],
              github: "https://github.com/AsimRaza141/MASEngineeringSolutions",
            },
            {
              title: "Bill Management System",
              description:
                "Bill Management System is a centralized platform designed to streamline electricity billing across multiple sites, ensuring accurate tracking",
              tech: [
                ".NET Core 8",
                "MVC Architecture",
                "Razor Views (MVC)",
                "SQL Server",
                "Entity Framework",
              ],
              github: "https://github.com/AsimRaza141/BillManagementSystem",
            },
            {
              title: "Files Explorer",
              description:
                "Files Explorer is a centralized platform that provides seamless and efficient access to files within dynamic directories, where content is frequently updated and actively utilized by multiple users",
              tech: [
                ".NET Core 9",
                "MVC Architecture",
                "Razor Views (MVC)",
                "SQL Server",
                "Authorization & Authentication",
              ],
              github: "https://github.com/AsimRaza141/FilesExplorer",
            },
          ].map((project, idx) => (
            <div className="project-card" key={idx}>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="tech-stack">
                {project.tech.map((tech, i) => (
                  <span className="tech-badge" key={i}>
                    {tech}
                  </span>
                ))}
              </div>
              <div className="project-links">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub →
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="section section-white">
        <div className="container">
          <h2 className="section-title">Work Experience</h2>

          {[
            {
              role: "Software Engineer",
              company: "Ali Akbar Group",
              period: "July 2022 - Present",
              responsibilities: [
                "Responsible for the coding, design, and layout of websites according to the company's specifications and ensuring websites are functional and up to user standards",
                "Improved the user interface and user experience on company websites, resulting in increased user engagement and satisfaction through the application of modern web design principles and technologies",
                "Ensured that company websites operate effectively across various browsers and devices by performing rigorous testing and troubleshooting",
              ],
            },
            {
              role: "Software Engineer (Internee)",
              company: "Cybersoft North America Inc.",
              period: "Apr 2024 - July 2024",
              responsibilities: [
                "Contributed to building and maintaining MVC web applications, gaining hands-on experience with the MVC architecture and the .NET framework",
                "Aided in integrating frontend user interfaces with backend logic using Razor syntax and C#, enhancing user experience and functionality",
                "Implemented CRUD operations (Create, Read, Update, Delete) in .NET applications, ensuring seamless interaction with databases and smooth user experience",
                "Assisted in debugging and troubleshooting application issues, identifying rootcauses, and proposing effective solutions to improve functionality and performance",
              ],
            },
            {
              role: ".NET Intern",
              company: "WAPDA Hospital Teaching Complex, Lahore",
              period: "Aug 2021 - Nov 2021",
              responsibilities: [
                "Supported the development of web applications using ASP.NET MVC, gaining hands-on experience in both frontend and backend development",
                "Assisted in designing and managing SQL databases, including writing basic queries and helping to maintain database integrity",
                "Utilized Entity Framework to manage data models and database interactions, optimizing application performance and maintaining data integrity",
              ],
            },
          ].map((exp, idx) => (
            <div className="experience-item" key={idx}>
              <div className="experience-header">
                <div>
                  <h3>{exp.role}</h3>
                  <p className="company">{exp.company}</p>
                </div>
                <p className="period" style={{ color: "#000000" }}>
                  {exp.period}
                </p>
              </div>

              <ul>
                {exp.responsibilities.map((resp, i) => (
                  <li key={i}>{resp}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Certifications Section */}
      <section id="certifications" className="section">
        <div className="container">
          <h2 className="section-title">Certifications</h2>
          <div className="card-grid">
            {[
              {
                name: "MS Office Certified",
                org: "Microsoft",
                year: "2018",
              },
              {
                name: "International Kangaroo Mathematics Contest (IKMC)",
                org: "World Mathematics Invitational",
                year: "2009",
              },
              {
                name: "International Kangaroo Mathematics Contest (IKMC)",
                org: "World Mathematics Invitational",
                year: "2011",
              },
              {
                name: "Software Quality Assurance",
                org: "10 Pearls",
                year: "2022",
              },
              {
                name: "President Literary Society of IBIT",
                org: "University of the Punjab",
                year: "2018-2022",
              },
            ].map((cert, idx) => (
              <div className="card" key={idx}>
                <h3>{cert.name}</h3>
                <p className="subtitle">{cert.org}</p>
                <p>{cert.year}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section">
        <div className="container">
          <h2 className="section-title">Let's Connect</h2>
          <p
            className="contact-intro"
            style={{
              fontSize: "1rem",
              color: "blue",
              maxWidth: "700px",
              margin: "1rem auto 2rem",
              lineHeight: "1.8",
              textAlign: "center",
              padding: "1.5rem 2rem",
              background:
                "linear-gradient(135deg, rgba(139, 92, 246, 0.05), rgba(236, 72, 153, 0.05))",
              borderRadius: "12px",
              border: "1px solid rgba(139, 92, 246, 0.1)",
              boxShadow: "0 4px 15px rgba(139, 92, 246, 0.08)",
              fontWeight: "700",
              letterSpacing: "0.3px",
            }}
          >
            I'm always open to discussing new opportunities, collaborations, or
            just having a chat about technology.
          </p>

          <div className="contact-grid-modern">
            <div className="contact-card-modern">
              <div className="contact-card-inner">
                <div className="contact-icon-modern">📧</div>
                <h3>Email</h3>
                <a
                  href="mailto:asim.raza9878@gmail.com"
                  className="contact-link"
                >
                  asim.raza9878@gmail.com
                </a>
                <div className="card-glow"></div>
              </div>
            </div>

            <div className="contact-card-modern">
              <div className="contact-card-inner">
                <div className="contact-icon-modern">💼</div>
                <h3>LinkedIn</h3>
                <a
                  href="https://www.linkedin.com/in/asim-raza-413403219"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-link"
                >
                  View Profile
                </a>
                <div className="card-glow"></div>
              </div>
            </div>

            <div className="contact-card-modern">
              <div className="contact-card-inner">
                <div className="contact-icon-modern">💻</div>
                <h3>GitHub</h3>
                <a
                  href="https://github.com/AsimRaza141"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-link"
                >
                  @AsimRaza141
                </a>
                <div className="card-glow"></div>
              </div>
            </div>
          </div>

          <div className="contact-form-wrapper">
            <div className="contact-form-glow"></div>
            <div className="contact-form-modern">
              <h3 className="form-title">Send a Message</h3>

              <div className="form-group-modern">
                <div className="input-icon">👤</div>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Your Name"
                  className="modern-input"
                />
              </div>

              <div className="form-group-modern">
                <div className="input-icon">✉️</div>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="Your Email"
                  className="modern-input"
                />
              </div>

              <div className="form-group-modern">
                <div className="input-icon textarea-icon">💬</div>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Your Message"
                  className="modern-textarea"
                  rows="5"
                ></textarea>
              </div>

              <button
                className={`btn-modern ${isSent ? "btn-success" : ""}`}
                onClick={handleContactSubmit}
              >
                {isSent ? (
                  <>
                    <span className="btn-icon">✓</span>
                    <span>Message Sent!</span>
                  </>
                ) : (
                  <>
                    <span className="btn-icon">📤</span>
                    <span>Send Message</span>
                  </>
                )}
              </button>

              <p className="form-security-note">
                🔒 Your information is secure and will be sent via WhatsApp
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>&copy; {new Date().getFullYear()} Asim Raza. Built with React.</p>
      </footer>
    </div>
  );
}

export default App;
