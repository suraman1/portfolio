import Surafel from "../assets/surafel.png";
import {
  SiFlutter,
  SiSpringboot,
  SiNodedotjs,
  SiReact,
  SiJavascript,
  SiPython,
  SiGit,
  SiDart,
  SiHtml5,
  SiCss,
} from "react-icons/si";

function Home() {
  const developer = {
    name: "Surafel Mesfin",
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "React",
      "Flutter",
      "Node & Express.js",
      "Springboot",
    ],
    passion: "Building mobile and web applications",
  };

  return (
    <>
      <section className="hero section container">
        <div className="hero-copy">
          <span className="eyebrow">I'M A MOBILE AND BACKEND DEVELOPER</span>
          <h1>
            Hi, I’m <span>Surafel</span>
          </h1>
          <h2>I build mobile and backend applications.</h2>
          <p className="intro">
            I'm a passionate mobile and backend developer specializing in
            building exceptional digital experiences with modern technologies.
          </p>
          <div className="hero-actions">
            <a className="button" href="#projects">
              View My Work <span>↗</span>
            </a>
            <a className="button button-outline" onClick={handleCV}>
              Download CV <span>↓</span>
            </a>
          </div>
          <div className="tech-stack">
            <p className="mini-heading">TECHNOLOGIES I WORK WITH</p>
            <div
              className="tech-icons"
              aria-label="HTML, CSS, JavaScript, React, Node.js, Flutter, Springboot, and Git"
            >
              <span className="tech html">
                <SiHtml5 />
              </span>
              <span className="tech css">
                <SiCss />
              </span>
              <span className="tech js">
                <SiJavascript />
              </span>
              <span className="tech python">
                <SiPython />
              </span>
              <span className="tech dart">
                <SiDart />
              </span>
              <span className="tech react">
                <SiReact />
              </span>
              <span className="tech node">
                <SiNodedotjs />
              </span>
              <span className="tech flutter">
                <SiFlutter />
              </span>
              <span className="tech springboot">
                <SiSpringboot />
              </span>
              <span className="tech git">
                <SiGit />
              </span>
            </div>
          </div>
        </div>
        <div className="hero-visual">
          <div className="portrait-orbit"></div>
          <img
            className="portrait"
            src={Surafel}
            alt="Portrait of Surafel Mesfin, Software developer"
          />
          <div className="code-card">
            <div className="code-top">
              <span>‹/› Code</span>
              <i></i>
            </div>
            <pre>
              <code>{JSON.stringify(developer, null, 2)}</code>
            </pre>
          </div>
          <span className="dot-grid" aria-hidden="true"></span>
        </div>
      </section>
    </>
  );
}

function handleCV(event) {
  event.preventDefault();
  const cv = `SURAFEl MESFIN
Junior Software Developer | Flutter & Backend Developer
[Addis Ababa, Ethiopia]
[+251940311937] | [surafelmesfin123@gmail.com]
[https://www.linkedin.com/in/surafel-m-a58534332/] | [https://github.com/suraman1]

PROFESSIONAL SUMMARY

Software Engineering undergraduate with practical experience developing mobile applications and backend systems through personal projects. Skilled in Flutter, Dart, JavaScript and Express.js, with knowledge of database management, RESTful API development, and object-oriented programming.
Passionate about building reliable, maintainable, and scalable software solutions. Seeking for a Junior Level Software Developer position where I can contribute to real-world projects, apply my technical skills, and grow as a software engineer.

TECHNICAL SKILLS
Programming Languages: Dart, Java, JavaScript, Python, C++.
Mobile Development: Flutter, Provider, Responsive UI Development.
Backend Development:  Express.js, Spring Boot, RESTful APIs.
Databases: PostgreSQL, MongoDB, SQL.
Tools: Git, GitHub, Docker, Postman, VS Code.
Computer Science: Data Structures and Algorithms, Object-Oriented Programming, Database Design

PROJECTS
Music Player Application
Flutter | Dart | Provider
Developed a music player application for Android. Implemented  provider for state management and audio packages local music library management.
GitHub: https://github.com/suraman1/music-player-app

E-Commerce Mobile Application
Flutter | Dart
Developed a mobile e-commerce application with a reusable widget-based architecture. Focused on responsive layouts and consistent UI components.
GitHub: [https://github.com/suraman1/e-commerce-app]

Backend Development Project
Node.js | Express.js | PostgreSQL
Designed and developed RESTful API endpoints. Explored authentication, authorization, input validation, and error handling.
GitHub: [https://github.com/suraman1/e-commerce-backend]

EDUCATION
Bachelor of Science in Software Engineering
Addis Ababa Science and Technology University
[2023] – Present
Relevant Coursework:
Data Structures and Algorithms . Object-Oriented Programming . Database Systems . Operating Systems . Computer Networks

ADDITIONAL INFORMATION
Strong problem-solving and analytical skills.
Comfortable learning new technologies and development tools.
Interested in collaborative software development and agile workflows.
Open to remote and on-site junior software development opportunities.
`;
  const blob = new Blob([cv], { type: "text/plain" });
  const url = URL.createObjectURL(blob);
  const downloadLink = document.createElement("a");
  downloadLink.href = url;
  downloadLink.download = "Surafel-CV.txt";
  document.body.appendChild(downloadLink);
  downloadLink.click();
  downloadLink.remove();
  URL.revokeObjectURL(url);
}

export default Home;
