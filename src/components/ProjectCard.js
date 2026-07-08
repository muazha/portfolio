export default function ProjectCard({ liveLink, srcImg, title, comment }) {
    return (
        <div className="Project-card">
            <a href={liveLink} target="_blank" rel="noopener noreferrer" className="Project-card-link">
                <img className="Project-img" src={srcImg} alt="Project screenshot" />
                <h3>{title}</h3>
                <p>{comment}</p>
            </a>
        </div>
    )
}