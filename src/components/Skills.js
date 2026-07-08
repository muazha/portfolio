import '../styles/Skills.css';
import { useRef } from "react";
import useScrollAnimation from '../hooks/useScrollAnimation';
import iconWebsite from "../assets/icon/icon-webpage.png";
import iconSettings from "../assets/icon/icon-settings.png";
import iconCharacter from "../assets/icon/icon-character.png";

export default function Skills() {

  const projectsRef = useRef(null);
  const isVisible = useScrollAnimation(projectsRef);

  return (
    <div ref={projectsRef} id='skills'>
      <div className={`container-skills ${isVisible ? "show-on-scroll" : "hidden-before-scroll"}`}>
        <div className="cv">
          <h2 style={{ color: "white" }}>
            I am Moaz, a Front-End Developer with practical experience in building and designing responsive user interfaces using modern web technologies. I have honed my skills through intensive, real-world projects and completed over 900 hours of documented training across certifications from{" "}
            <a className="FreeCodeCamp" href="https://www.freecodecamp.org/" target="_blank" rel="noopener noreferrer">
              FreeCodeCamp
            </a>
            , achieved through continuous dedication and hands-on application.
          </h2>
        </div>

        <div className="container-img">
          <img
            className="imgCode"
            src={iconWebsite}
            alt="Web development icon"
          />
          <img
            className="imgTrs"
            src={iconSettings}
            alt="Settings icon"
          />
          <img
            className="imgPrgram"
            src={iconCharacter}
            alt="Character icon"
          />
        </div>
      </div>

    </div>
  );
}