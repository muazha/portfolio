import '../styles/ProjectsSection.css';
import { useRef } from 'react';
import useScrollAnimation from '../hooks/useScrollAnimation';
import ProjectCard from './ProjectCard';
import weather from "../assets/images/weather.png";
import calculator from "../assets/images/calculator.png";
import platformGame from "../assets/images/PlatformGame.png";
import quote from "../assets/images/RandomQuoteMachine.png";

const projectsData = [
    {
        id: 1,
        title: "Full-Stack Weather App",
        comment: "A responsive React app with automated geolocation and a custom Node.js backend handling strict input validation and a 10-minute caching layer.",
        srcImage: weather,
        liveLink: "https://muazha.github.io/weather/"
    },
    {
        id: 2,
        title: "Advanced React Calculator",
        comment: "A robust calculator passing all strict freeCodeCamp tests, handling complex operator overrides, precise decimal states, and zero-division guardrails.",
        srcImage: calculator,
        liveLink: "https://muazha.github.io/JavaScript-calculator/"
    },
    {
        id: 3,
        title: "Dynamic Random Quote Machine",
        comment: "An interactive quote generator featuring smooth, dynamic CSS color transitions and asynchronous API data fetching with optimized state rendering.",
        srcImage: quote,
        liveLink: "https://muazha.github.io/Random-Quote-Machine/"
    },
    {
        id: 4,
        title: "2D Physics Platformer Game",
        comment: "An arcade platformer built from scratch utilizing a custom physics loop to simulate responsive gravity, collision detection, and player state tracking.",
        srcImage: platformGame,
        liveLink: "https://muazha.github.io/PlatformGame/"
    }
];
export default function ProjectsSection() {
    const projectsRef = useRef(null);
    const isVisible = useScrollAnimation(projectsRef, 0.4);

    return (
        <div ref={projectsRef} id='projects'>
            <div className={`Projects-section-container ${isVisible ? "show-on-scroll" : "hidden-before-scroll"}`}>
                {projectsData.map((project) => (
                    <ProjectCard srcImg={project.srcImage} title={project.title} comment={project.comment} liveLink={project.liveLink} key={project.id} />
                ))}
            </div>
        </div>
    )
}