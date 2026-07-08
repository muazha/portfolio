import '../styles/Certificates.css';
import { useRef } from "react";

import useScrollAnimation from '../hooks/useScrollAnimation';
import certWebDesign from "../assets/images/cert-webd-esign-fcc.png";
import certJsAlgorithms from "../assets/images/cert-js-fcc.png";
import certFrontEnd from "../assets/images/cert-Front-End-fcc.png";

export default function Certificates() {


      const projectsRef = useRef(null);
      const isVisible =  useScrollAnimation(projectsRef);

    return (
        <div ref={projectsRef} className="Certificates-container" id='certificates'>
            <div className={`Certificates-grid ${isVisible ? "show-on-scroll" : "hidden-before-scroll"}`}>

                <a target="_blank" rel='noopener noreferrer' href="https://freecodecamp.org/certification/fcc24d13bfc-a213-4ba2-8a29-d0ee3a8a1b9f/responsive-web-design">
                    <img src={certWebDesign} alt="Responsive Web Design Certificate" className="Certificates-image" />
                </a>

                <a target="_blank" rel='noopener noreferrer' href="https://freecodecamp.org/certification/fcc24d13bfc-a213-4ba2-8a29-d0ee3a8a1b9f/javascript-algorithms-and-data-structures-v8">
                    <img src={certJsAlgorithms} alt="JavaScript Algorithms Certificate" className="Certificates-image" />
                </a>

                <a target="_blank" rel='noopener noreferrer' href="https://freecodecamp.org/certification/fcc24d13bfc-a213-4ba2-8a29-d0ee3a8a1b9f/front-end-development-libraries">
                    <img src={certFrontEnd} alt="Front End Development Libraries Certificate" className="Certificates-image" />
                </a>
            </div>
        </div>
    );
}