import { useState } from "react";
import resume from "./assets/pdf/Muthu_CV.pdf";
import menu from "./assets/menu_bar.svg";

function Header({ experienceRef, projectsRef, footerRef }) {
  const [showMenu, setShowMenu] = useState(false);

  const scrollToExperience = () => {
    experienceRef.current?.scrollIntoView({
      behavior: "smooth",
    });
    setShowMenu(false);
  };

  const scrollToProjects = () => {
    projectsRef.current?.scrollIntoView({
      behavior: "smooth",
    });
    setShowMenu(false);
  };

  const scrollToFooter = () => {
    footerRef.current?.scrollIntoView({
      behavior: "smooth",
    });
    setShowMenu(false);
  };

  return (
    <div className="header_con">
      <div className="com_wid head_padd">
        <img className={`menu ${showMenu ? "menu_active" : ""}`} src={menu} alt="menu"  onClick={() => setShowMenu(!showMenu)}/>

        <h2 className="name">Muthuvel Pandi</h2>

        <div className="head_rt">
          <ul className={`rt_content ${showMenu ? "active" : ""}`}>
            <li onClick={scrollToExperience}>Experience</li>
            <li onClick={scrollToProjects}>Projects</li>
            <li onClick={scrollToFooter}>Contact</li>
          </ul>

          <a href={resume} download>
            Resume
          </a>
        </div>

      </div>
    </div>
  );
}

export default Header;