function Project() {
  return (
    <>
      <section className="projects-section section" id="projects">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">FEATURED PROJECTS</span>
            <h2>Some of My Recent Work</h2>
            <span className="heading-line"></span>
          </div>
          <div className="projects-grid">
            <article className="project-card">
              <div className="project-art ecommerce">
                <span className="project-number">01</span>
                <div className="mock-window">
                  <b>Shopy</b>
                  <i></i>
                  <i></i>
                  <i></i>
                  <div className="mock-circle"></div>
                </div>
              </div>
              <div className="project-info">
                <h3>E-Commerce android application</h3>
                <p>
                  Full-stack e-commerce application with Flutter as a frontend
                  and Express.js as backend
                </p>
                <a
                  href="https://github.com/suraman1/e-commerce-app"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View Project ↗
                </a>
              </div>
            </article>
            <article className="project-card">
              <div className="project-art tasks">
                <span className="project-number">02</span>
                <div className="task-window">
                  <b>Songs</b>
                  <div className="task-row"></div>
                  <div className="task-row"></div>
                  <div className="task-row"></div>
                  <div className="task-button"></div>
                </div>
              </div>
              <div className="project-info">
                <h3>Music Player android app</h3>
                <p>
                  An android offline device music player application with
                  Flutter{" "}
                </p>
                <a
                  href="https://github.com/suraman1/music-player-app"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View Project ↗
                </a>
              </div>
            </article>
            <article className="project-card">
              <div className="project-art crypto">
                <span className="project-number">03</span>
                <div className="chart-window">
                  <b>Guest visists</b>
                  <div className="chart-line"></div>
                  <div className="chart-bars">
                    <i></i>
                    <i></i>
                    <i></i>
                    <i></i>
                    <i></i>
                  </div>
                </div>
              </div>
              <div className="project-info">
                <h3>Hotel room reservation Backend</h3>
                <p>A hotel room reservation backend with php custom mvc</p>
                <a
                  href="https://github.com/suraman1/hotel-room-reservation-backend"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View Project ↗
                </a>
              </div>
            </article>
          </div>
          <div className="slider-dots" aria-label="Project slides">
            <button className="selected" aria-label="Slide 1"></button>
            <button aria-label="Slide 2"></button>
            <button aria-label="Slide 3"></button>
          </div>
        </div>
      </section>
    </>
  );
}

export default Project;
