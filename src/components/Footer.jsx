import { FaGithub, FaInstagram, FaLinkedin} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
function Footer() {
  return (
    <>
      <footer className="footer container">
        <div className="socials">
          <span className="eyebrow">FOLLOW ME</span>
          <div className="social-icons">
            <a
              href="https://github.com/suraman1"
              aria-label="GitHub"
              target="_blank"
              rel="noopener noreferer"
            >
              <FaGithub />
            </a>
            <a
              href="https://www.linkedin.com/in/surafel-m-a58534332"
              aria-label="LinkedIn"
              target="_blank"
              rel="noopener noreferer"
            >
              <FaLinkedin />
            </a>
            <a
              href="https://x.com/bobsurafel"
              aria-label="X"
              target="_blank"
              rel="noopener noreferer"
            >
              <FaXTwitter />
            </a>
            <a
              href="https://www.instagram.com/bob.surafel?lqvp=Mm1wbmt0NjJzdnZs"
              aria-label="Instagram"
              target="_blank"
              rel="noopener noreferer"
            >
              <FaInstagram />
            </a>
          </div>
          <a href="mailto:surafelmesfin123@gmail.com">
            ✉ surafelmesfin123@gmail.com
          </a>
          <a href="tel:+251940311937">♧ +251 940311937</a>
        </div>
        <div className="site-rights">
          <p>
            © {new Date().getFullYear()} Surafel By Mobile and Backend
            Developer.
          </p>
          <p> All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}

export default Footer;
