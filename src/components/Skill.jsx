import {
  SiFlutter,
  SiSpringboot,
  SiNodedotjs,
  SiReact,
  SiJavascript,
  SiExpress,
  SiGit,
  SiHtml5,
  SiCss,
  SiDocker
} from "react-icons/si";
function Skill() {
  return (
    <>
      <section className="skills-section section container" id="skills">
        <div className="section-heading">
          <span className="eyebrow">MY SKILLS</span>
          <h2>Technologies I Master</h2>
          <span className="heading-line"></span>
        </div>
        <div className="skills-grid">
          <div className="skill">
            <div>
              <span className="skill-name">
                <b className="skill-logo html">
                  <SiHtml5 />
                </b>
                HTML
              </span>
              <span>95%</span>
            </div>
            <div className="progress">
              <i style={{ "--level": "95%" }}></i>
            </div>
          </div>
          <div className="skill">
            <div>
              <span className="skill-name">
                <b className="skill-logo react">
                  <SiReact />
                </b>
                React.js
              </span>
              <span>85%</span>
            </div>
            <div className="progress">
              <i style={{ "--level": "85%" }}></i>
            </div>
          </div>
          <div className="skill">
            <div>
              <span className="skill-name">
                <b className="skill-logo node">
                  <SiNodedotjs />
                  <SiExpress />
                </b>
                Node.js & Express.js
              </span>
              <span>90%</span>
            </div>
            <div className="progress">
              <i style={{ "--level": "90%" }}></i>
            </div>
          </div>
          <div className="skill">
            <div>
              <span className="skill-name">
                <b className="skill-logo css">
                  <SiCss />
                </b>
                CSS
              </span>
              <span>70%</span>
            </div>
            <div className="progress">
              <i style={{ "--level": "70%" }}></i>
            </div>
          </div>
          <div className="skill">
            <div>
              <span className="skill-name">
                <b className="skill-logo springboot">
                  <SiSpringboot />
                </b>
                Springboot
              </span>
              <span>70%</span>
            </div>
            <div className="progress">
              <i style={{ "--level": "70%" }}></i>
            </div>
          </div>

          <div className="skill">
            <div>
              <span className="skill-name">
                <b className="skill-logo flutter">
                  <SiFlutter />
                </b>
                Flutter
              </span>
              <span>80%</span>
            </div>
            <div className="progress">
              <i style={{ "--level": "80%" }}></i>
            </div>
          </div>
          <div className="skill">
            <div>
              <span className="skill-name">
                <b className="skill-logo js">
                  <SiJavascript />
                </b>
                JavaScript
              </span>
              <span>95%</span>
            </div>
            <div className="progress">
              <i style={{ "--level": "95%" }}></i>
            </div>
          </div>
          <div className="skill">
            <div>
              <span className="skill-name">
                <b className="skill-logo git">
                  <SiGit />
                </b>
                Git
              </span>
              <span>75%</span>
            </div>
            <div className="progress">
              <i style={{ "--level": "75%" }}></i>
            </div>
          </div>
          <div className="skill">
            <div>
              <span className="skill-name">
                <b className="skill-logo docker">
                  <SiDocker />
                </b>
                Docker
              </span>
              <span>75%</span>
            </div>
            <div className="progress">
              <i style={{ "--level": "75%" }}></i>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Skill;
