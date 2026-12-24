function About() {
  return (
    <>
      <section className="about-section section" id="about">
        <div className="container about-grid">
          <div>
            <span className="eyebrow">ABOUT ME</span>
            <h2 className="section-lead">
              Software Engineering Student <br></br> from AASTU
            </h2>
            <p className="body-copy">
              I am a Software Engineering student based in Addis Ababa,
              Ethiopia. My curiosity for technology sparked during my freshman
              year when I began exploring how digital products work. That
              curiosity led me to pursue a major in Software Engineering, and
              since then, I’ve been turning ideas into reality by building
              personal projects across web and mobile platforms. I’m passionate
              about continuous learning and problem-solving, and I’m currently
              seeking internship opportunities where I can contribute to
              real-world projects, grow as a developer, and make a meaningful
              impact.
            </p>
            <a className="button button-outline button-small" href="#contact">
              Learn More About Me <span>♙</span>
            </a>
          </div>
          <div className="stats-grid">
            <div className="stat">
              <span className="stat-icon">▣</span>
              <div>
                <strong>1+</strong>
                <small>Years Experience</small>
              </div>
            </div>
            <div className="stat">
              <span className="stat-icon">&lt;/&gt;</span>
              <div>
                <strong>5+</strong>
                <small>Projects Completed</small>
              </div>
            </div>
            <div className="stat">
              <span className="stat-icon">☺</span>
              <div>
                <strong>160+</strong>
                <small>Leetcode problems solved</small>
              </div>
            </div>
            <div className="stat">
              <span className="stat-icon">♜</span>
              <div>
                <strong>100%</strong>
                <small>Personal Satisfaction</small>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default About;
