import { useEffect } from "react";
function Header() {
  useEffect(() => {
    const menuToggle = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");
    const handleToggle = () => {
      const isOpen = navLinks?.classList.toggle("open");
      menuToggle?.setAttribute("aria-expanded", String(isOpen));
    };
    const handleLinkClick = () => {
      navLinks?.classList.remove("open");
      menuToggle?.setAttribute("aria-expanded", "false");
    };

    menuToggle?.addEventListener("click", handleToggle);

        const links = navLinks?.querySelectorAll("a");
        links?.forEach((link) => {
          link.addEventListener("click", handleLinkClick);
        });

    return () => {
      menuToggle?.removeEventListener("click", handleToggle);
       links?.forEach((link) => {
         link.removeEventListener("click", handleLinkClick);
       });
    };
  }, []);
  return (
    <>
      <header className="site-header" id="top">
        <nav className="nav container" aria-label="Main navigation">
          <a className="brand" href="#top">
            <span className="brand-mark">&lt;/&gt;</span> Surafel Mesfin
          </a>
          <button
            className="menu-toggle"
            aria-label="Toggle navigation"
            aria-expanded="false"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
          <div className="nav-links">
            <a
              href="#top"
              className="active"
              onClick={(e) => {
                document.querySelectorAll(".nav-links a").forEach((a) => {
                  a.classList.remove("active");
                });
                e.currentTarget.classList.add("active");
              }}
            >
              Home
            </a>
            <a
              href="#about"
              onClick={(e) => {
                document.querySelectorAll(".nav-links a").forEach((a) => {
                  a.classList.remove("active");
                });
                e.currentTarget.classList.add("active");
              }}
            >
              About
            </a>
            <a
              href="#skills"
              onClick={(e) => {
                document.querySelectorAll(".nav-links a").forEach((a) => {
                  a.classList.remove("active");
                });
                e.currentTarget.classList.add("active");
              }}
            >
              Skills
            </a>
            <a
              href="#projects"
              onClick={(e) => {
                document.querySelectorAll(".nav-links a").forEach((a) => {
                  a.classList.remove("active");
                });
                e.currentTarget.classList.add("active");
              }}
            >
              Projects
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                documet.querySelectorAll(".nav-links a").forEach((a) => {
                  a.classList.remove("active");
                });
                e.currentTarget.classList.add("active");
              }}
            >
              Contact
            </a>
          </div>
        </nav>
      </header>
    </>
  );
}

export default Header;
