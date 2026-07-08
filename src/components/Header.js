import "../styles/Header.css"
import { useEffect, useState, useRef } from "react";

import iconBicycle from "../assets/icon/icon-bicycle.png";
import iconCss from "../assets/icon/icon-css.png";
import iconHtml from "../assets/icon/icon-html.png";
import iconJs from "../assets/icon/icon-js.png";

export default function Header() {
  const [animateText, setAnimateText] = useState(false);
  const [animateMoo, setAnimateMoo] = useState(false);
  const [animateCss, setAnimateCss] = useState(false);
  const [animateHtml, setAnimateHtml] = useState(false);
  const [animateJs, setAnimateJs] = useState(false);

  const textRef = useRef(null);
  const cssRef = useRef(null);
  const htmlRef = useRef(null);
  const jsRef = useRef(null);
  const bikeRef = useRef(null);

  useEffect(() => {
    const timers = [
      setTimeout(() => setAnimateText(true), 100),
      setTimeout(() => setAnimateMoo(true), 250),
      setTimeout(() => setAnimateCss(true), 400),
      setTimeout(() => setAnimateHtml(true), 700),
      setTimeout(() => setAnimateJs(true), 1000)
    ];

    return () => timers.forEach(clearTimeout);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      const screenHeight = window.innerHeight;
      const translateY = Math.min(y * 0.7, screenHeight * 0.6);
      const opacity = Math.max(1 - y / 150, 0);

      if (textRef.current) {
        textRef.current.style.transform = `translateY(-${translateY * 2}px)`;
        textRef.current.style.opacity = opacity;
      }
      if (cssRef.current) {
        cssRef.current.style.transform = `translateY(-${translateY * 5}px)`;
        cssRef.current.style.opacity = opacity;
      }
      if (htmlRef.current) {
        htmlRef.current.style.transform = `translateY(-${translateY * 5}px)`;
        htmlRef.current.style.opacity = opacity;
      }
      if (jsRef.current) {
        jsRef.current.style.transform = `translateY(-${translateY * 5}px)`;
        jsRef.current.style.opacity = opacity;
      }
      if (bikeRef.current) {
        const moveLeft = Math.min(y * 2.0, 1200);
        bikeRef.current.style.transform = `translateX(${-moveLeft}px)`;
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="header" id="home">

      <div className="header-top">
        <h1 className="logo">MOAZ</h1>
        <ul>
          <li><a href="#home">Home</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#certificates">Certificates</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact Me</a></li>
        </ul>
      </div>

      <div className="container-header">
        <div
          ref={textRef}
          className={`header-text ${animateText ? "show-on-load" : "hidden-start"}`}
        >
          <h1>Hi, I am a Front-End Developer</h1>
          <h1>I would love to help you</h1>
          <h1>build your next website</h1>
        </div>

        <div className="imgs">
          <img
            ref={bikeRef}
            className={`imgMoo ${animateMoo ? "show-on-loadMoo" : "hidden-startMoo"}`}
            src={iconBicycle}
            alt="Delivery bike"
          />
          <img
            ref={cssRef}
            className={`imgCss ${animateCss ? "show-on-load" : "hidden-start"}`}
            src={iconCss}
            alt="CSS"
          />
          <img
            ref={htmlRef}
            className={`imgHtml ${animateHtml ? "show-on-load" : "hidden-start"}`}
            src={iconHtml}
            alt="HTML"
          />
          <img
            ref={jsRef}
            className={`imgJS ${animateJs ? "show-on-load" : "hidden-start"}`}
            src={iconJs}
            alt="JavaScript"
          />
        </div>
      </div>
    </div>
  );
}